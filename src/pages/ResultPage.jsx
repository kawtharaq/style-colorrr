import { useState, useEffect } from 'react';
import { BODIES, WARDROBE } from '../data/constants';
import { exportPNG, exportJSON, exportCSS } from '../utils/colorUtils';
import { useAuth } from '../hooks/useAuth';

function ColorCard({ color }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="color-card" onClick={() => {
      navigator.clipboard.writeText(color.hex.toUpperCase()).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }}>
      <div className="swatch" style={{ background: color.hex }} />
      <div className="cinfo">
        <div className="chex">{color.hex.toUpperCase()}</div>
        <div className="cname">{color.name}</div>
      </div>
      {copied && <div className="copy-toast">Copié !</div>}
    </div>
  );
}

const TABS = ['palette', 'vetements', 'export'];
const TAB_LABELS = {
  palette:   '🎨 Palette',
  vetements: '👗 Vêtements',
  export:    '📤 Export',
};
const OCC   = ['all', 'casual', 'bureau', 'soiree', 'sport'];
const OCC_L = { all: 'Tout', casual: 'Casual', bureau: 'Bureau', soiree: 'Soirée', sport: 'Sport' };

export default function ResultPage({ data, onBack }) {
  const { eye, skin, body, colors } = data;
  const { user, addToHistory, toggleFavorite, isFavorite } = useAuth();
  const bd     = BODIES[body];
  const [tab,        setTab]       = useState('palette');
  const [occ,        setOcc]       = useState('all');
  const [advice,     setAdvice]    = useState('');
  const [advLoading, setAdvLoading] = useState(true);

  const paletteId = `${eye.hex}-${skin.hex}-${body}`;

  useEffect(() => {
    loadAdvice();
    if (user) {
      const entry = {
        id:     paletteId,
        date:   new Date().toISOString(),
        eye, skin, body,
        colors: colors.slice(0, 4).map(c => c.hex),
        label:  `${eye.label} · ${skin.label} · ${bd.name}`,
      };
      addToHistory(entry);
    }
  // eslint-disable-next-line
  }, []);

  const loadAdvice = async () => {
    setAdvLoading(true);
    const hexList = colors.map(c => `${c.name}: ${c.hex}`).join(', ');
    const prompt = `Tu es une experte en colorimétrie et conseil en image personnelle.

Caractéristiques de la cliente :
- Morphologie : ${bd.name} (${bd.desc})
- Yeux : ${eye.label} (${eye.hex})
- Peau : ${skin.label} (${skin.hex})
- Palette générée : ${hexList}

Donne des conseils CONCRETS et PERSONNALISÉS, structurés en 4 parties courtes :
1. **Couleurs qui te subliment** — pourquoi ces couleurs marchent pour ce profil
2. **Tenues par occasion** — casual, soirée, bureau avec exemples précis
3. **Pièces clés** — vêtements et accessoires adaptés à la morphologie ${bd.name}
4. **Ton look signature** — une tenue complète et mémorable

Ton chaleureux, direct, motivant. Maximum 320 mots. En français.`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model:      'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages:   [{ role: 'user', content: prompt }],
        }),
      });
      const d = await res.json();
      setAdvice(d.content?.map(b => b.text || '').join('') || '');
    } catch {
      setAdvice('Une erreur est survenue. Réessaie dans quelques instants.');
    }
    setAdvLoading(false);
  };

  const handleFav = () => {
    if (!user) { alert('Connecte-toi pour ajouter aux favoris !'); return; }
    toggleFavorite(paletteId);
  };

  const items = (WARDROBE[body] || []).filter(i => occ === 'all' || i.occ === occ);

  return (
    <div className="page-wrapper">
      {/* Navbar */}
      <nav className="nav">
        <div className="nav-logo">Style<em>Palette</em></div>
      </nav>

      <div className="page-container">
        {/* Result header */}
        <div className="result-header">
          <button className="result-back" onClick={onBack}>← Modifier</button>
          <div className="result-title">
            <span className="result-title-icon">{bd.icon}</span>
            <div>
              <div className="rt-name">Morphologie {bd.name}</div>
              <div className="rt-sub">{eye.label} · {skin.label}</div>
            </div>
          </div>
          <div className="result-actions">
            <button
              className={`fav-btn ${isFavorite(paletteId) ? 'faved' : ''}`}
              onClick={handleFav}
              title="Ajouter aux favoris"
            >
              {isFavorite(paletteId) ? '♥' : '♡'}
            </button>
          </div>
        </div>

        {/* AI Advice banner */}
        <div className="advice-banner">
          <div className="advice-banner-title">✨ Conseils personnalisés</div>
          {advLoading ? (
            <div className="advice-loading">
              <div className="pulse-dots"><span /><span /><span /></div>
              <span>Claude analyse ton profil…</span>
            </div>
          ) : (
            <div
              className="advice-text"
              dangerouslySetInnerHTML={{
                __html: advice
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\n/g, '<br />'),
              }}
            />
          )}
        </div>

        {/* Tabs */}
        <div className="tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={`tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        {/* ── Palette tab ── */}
        {tab === 'palette' && (
          <div>
            <div className="palette-row">
              {colors.map((c, i) => <ColorCard key={i} color={c} />)}
            </div>
            <div className="tips-row">
              {bd.tips.map((t, i) => <span key={i} className="tip">{t}</span>)}
            </div>
            <p className="notice">Clique sur une couleur pour copier le code Hex</p>
          </div>
        )}

        {/* ── Vêtements tab ── */}
        {tab === 'vetements' && (
          <div>
            <div className="occ-filter">
              {OCC.map(o => (
                <button
                  key={o}
                  className={`occ-btn ${occ === o ? 'active' : ''}`}
                  onClick={() => setOcc(o)}
                >
                  {OCC_L[o]}
                </button>
              ))}
            </div>
            <div className="wardrobe-grid">
              {items.map((item, idx) => {
                const color = colors[idx % colors.length]?.hex || '#ccc';
                return (
                  <div className="wardrobe-item" key={idx}>
                    <div
                      className="wi-color"
                      style={{
                        background: `${color}18`,
                        borderBottom: `.5px solid ${color}55`,
                      }}
                    >
                      <span style={{ fontSize: 34 }}>{item.emoji}</span>
                    </div>
                    <div className="wi-body">
                      <div className="wi-name">{item.name}</div>
                      <div className="wi-desc">{item.desc}</div>
                      <span className="wi-occ">{item.occ}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Export tab ── */}
        {tab === 'export' && (
          <div className="export-grid">
            {[
              {
                icon: '🖼️',
                name: 'Image PNG',
                desc: 'Ta palette en image haute qualité',
                action: () => exportPNG(colors, eye, skin, bd.name),
              },
              {
                icon: '📄',
                name: 'JSON',
                desc: 'Tous les codes couleur en JSON',
                action: () => exportJSON({ eye, skin, body: bd.name, colors }),
              },
              {
                icon: '💻',
                name: 'Variables CSS',
                desc: 'Prêt à coller dans ton projet',
                action: () => exportCSS(colors),
              },
            ].map(ex => (
              <div key={ex.name} className="export-card" onClick={ex.action}>
                <div className="export-icon">{ex.icon}</div>
                <div className="export-name">{ex.name}</div>
                <div className="export-desc">{ex.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
