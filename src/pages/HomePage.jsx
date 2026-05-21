import { useState } from 'react';
import { EYES, SKINS, BODIES } from '../data/constants';
import { buildColors, detectBodyType } from '../utils/colorUtils';
import { useAuth } from '../hooks/useAuth';

function SwatchRow({ options, selected, onSelect }) {
  return (
    <div className="sw-row">
      {options.map(item => (
        <div
          key={item.hex}
          className={`sw ${selected?.hex === item.hex ? 'active' : ''}`}
          style={{ background: item.hex }}
          title={item.label}
          onClick={() => onSelect(item)}
        />
      ))}
    </div>
  );
}

export default function HomePage({ onGenerate, onOpenAuth }) {
  const { user } = useAuth();
  const [measures, setMeasures] = useState({ chest: '', waist: '', hips: '' });
  const [body, setBody] = useState(null);
  const [eye, setEye] = useState(null);
  const [skin, setSkin] = useState(null);

  const currentStep = !body ? 0 : !eye ? 1 : !skin ? 2 : 3;
  const canGenerate = body && eye && skin;

  const handleMeasure = (field, val) => {
    const next = { ...measures, [field]: val };
    setMeasures(next);
    const { chest, waist, hips } = next;
    if (chest && waist && hips) setBody(detectBodyType(+chest, +waist, +hips));
    else setBody(null);
  };

  const handleGenerate = () => {
    if (!body || !eye || !skin) return;
    const colors = buildColors(eye, skin, body);
    onGenerate({ eye, skin, body, colors, measures });
  };

  const handleSurprise = () => {
    const e = EYES[Math.floor(Math.random() * EYES.length)];
    const s = SKINS[Math.floor(Math.random() * SKINS.length)];
    const presets = [
      { chest: 85, waist: 65, hips: 88 },
      { chest: 92, waist: 78, hips: 98 },
      { chest: 88, waist: 70, hips: 100 },
      { chest: 95, waist: 82, hips: 95 },
      { chest: 100, waist: 78, hips: 90 },
    ];
    const m = presets[Math.floor(Math.random() * presets.length)];
    const b = detectBodyType(m.chest, m.waist, m.hips);
    setEye(e); setSkin(s); setBody(b);
    setMeasures({ chest: m.chest, waist: m.waist, hips: m.hips });
    const colors = buildColors(e, s, b);
    onGenerate({ eye: e, skin: s, body: b, colors, measures: m });
  };

  const bd = body ? BODIES[body] : null;

  return (
    <div className="page-wrapper">
      {/* Navbar */}
      <nav className="nav">
        <div className="nav-logo">Style<em>Palette</em></div>
        <button className="nav-account" onClick={() => onOpenAuth(user)}>
          {user ? `👤 ${user.name}` : '👤 Mon compte'}
        </button>
      </nav>

      <div className="page-container">
        <button className="back-btn-link" onClick={() => onOpenAuth('back')}>
          ← Retour à l'accueil
        </button>

        <div className="page-heading">
          <p className="section-label">Créer ma palette</p>
          <h2>Tes <em>caractéristiques</em><br />naturelles</h2>
          <p>Remplis les 3 étapes ci-dessous pour générer ta palette de couleurs personnalisée.</p>
        </div>

        {/* Progress */}
        <div className="progress-bar">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className={`progress-segment ${i < currentStep ? 'done' : i === currentStep ? 'active' : ''}`}
            />
          ))}
        </div>

        {/* Mesures */}
        <div className="card">
          <div className="card-title">① Mesures corporelles (cm)</div>
          <div className="measures-grid">
            {[
              ['chest', 'Poitrine', '90'],
              ['waist', 'Taille',   '70'],
              ['hips',  'Hanches',  '95'],
            ].map(([f, l, p]) => (
              <div className="measure-field" key={f}>
                <label>{l}</label>
                <input
                  type="number" placeholder={p}
                  value={measures[f]}
                  onChange={e => handleMeasure(f, e.target.value)}
                  min="40" max="200"
                />
                <div className="measure-unit">cm</div>
              </div>
            ))}
          </div>

          {bd && (
            <div className="body-detected">
              <span className="body-detected-icon">{bd.icon}</span>
              <div>
                <div className="body-detected-name">{bd.name}</div>
                <div className="body-detected-desc">{bd.desc}</div>
              </div>
              <span className="body-detected-badge">Morphologie détectée ✓</span>
            </div>
          )}
        </div>

        {/* Yeux */}
        <div className="card">
          <div className="card-title">② Couleur des yeux</div>
          <SwatchRow options={EYES} selected={eye} onSelect={setEye} />
          <div className="sw-chosen">
            <div className="sw-chosen-dot" style={{ background: eye?.hex || '#D8D4CE' }} />
            <span>{eye?.label || 'Choisissez une couleur…'}</span>
          </div>
        </div>

        {/* Peau */}
        <div className="card">
          <div className="card-title">③ Teinte de peau</div>
          <SwatchRow options={SKINS} selected={skin} onSelect={setSkin} />
          <div className="sw-chosen">
            <div className="sw-chosen-dot" style={{ background: skin?.hex || '#D8D4CE' }} />
            <span>{skin?.label || 'Choisissez une teinte…'}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="actions-row">
          <button className="btn-primary" onClick={handleGenerate} disabled={!canGenerate}>
            Générer ma palette →
          </button>
          <button className="btn-secondary" onClick={handleSurprise}>
            ✦ Surprise me
          </button>
        </div>
      </div>
    </div>
  );
}
