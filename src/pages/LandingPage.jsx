import { useState } from 'react';
import { BODIES } from '../data/constants';

const PALETTE_PREVIEW = ['#C9A0DC', '#3A6B9B', '#4A7C59', '#F2A65A', '#D4897A', '#C68642', '#1A1410'];

const FEATURES = [
  {
    icon: '⏳',
    title: 'Détection morphologie',
    desc: 'Entrez poitrine, taille et hanches. Votre morphologie est détectée automatiquement parmi 5 profils.',
  },
  {
    icon: '🎨',
    title: 'Palette personnalisée',
    desc: 'Basée sur la colorimétrie saisonnière, votre palette est générée selon vos caractéristiques naturelles.',
  },
  {
    icon: '👗',
    title: 'Recommandations tenues',
    desc: 'Des suggestions vestimentaires pour chaque occasion : Casual, Bureau, Soirée, Sport.',
  },
  {
    icon: '💾',
    title: 'Export multi-format',
    desc: 'Exportez votre palette en PNG, en JSON ou en variables CSS pour vos projets.',
  },
  {
    icon: '♥',
    title: 'Favoris & historique',
    desc: 'Créez votre compte pour sauvegarder vos palettes préférées et votre historique.',
  },
  {
    icon: '✦',
    title: 'Mode Surprise',
    desc: 'Le mode Surprise génère un profil aléatoire pour explorer de nouvelles combinaisons.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Vos mesures',
    desc: 'Entrez poitrine, taille et hanches. Votre morphologie est détectée instantanément.',
  },
  {
    num: '02',
    title: 'Vos caractéristiques',
    desc: 'Choisissez la couleur de vos yeux et votre teinte de peau parmi les nuances proposées.',
  },
  {
    num: '03',
    title: 'Votre palette',
    desc: 'StylePalette génère vos couleurs idéales et des tenues adaptées à votre profil unique.',
  },
  {
    num: '04',
    title: 'Exportez & profitez',
    desc: 'Sauvegardez, exportez et retrouvez votre palette à tout moment depuis votre compte.',
  },
];

export default function LandingPage({ onStart, onOpenAuth, user }) {
  const [activeMorpho, setActiveMorpho] = useState('rectangle');

  return (
    <div>
      {/* ── Navbar ── */}
      <nav className="nav">
        <div className="nav-logo">Style<em>Palette</em></div>
        <div className="nav-right">
          <button className="nav-account" onClick={() => onOpenAuth(user)}>
            {user ? `👤 ${user.name}` : '👤 Mon compte'}
          </button>
          <button className="nav-cta" onClick={onStart}>Commencer →</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Découvrez votre style personnel
        </div>
        <h1 className="hero-title">Style<em>Palette</em></h1>
        <p className="hero-sub">
          Votre palette de couleurs personnelle basée sur votre morphologie,
          la couleur de vos yeux et votre teinte de peau.
        </p>
        <div className="hero-dots">
          {PALETTE_PREVIEW.map((c, i) => (
            <div key={i} className="hero-dot" style={{ background: c }} />
          ))}
        </div>
        <button className="hero-btn" onClick={onStart}>
          Commencer maintenant →
        </button>
        <p className="hero-btn-label">Découvrir</p>
      </section>

      {/* ── Features ── */}
      <section className="features-section">
        <p className="section-label" style={{ textAlign: 'center' }}>Ce que nous offrons</p>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 64 }}>
          Une approche<br /><em>scientifique</em><br />du style personnel
        </h2>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="steps-section">
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <p className="section-label">Comment ça marche</p>
          <h2 className="section-title">Simple. Rapide.<br /><em>Personnalisé.</em></h2>
        </div>
        <div className="steps-row" style={{ maxWidth: 960, margin: '0 auto' }}>
          {STEPS.map((s, i) => (
            <div key={i} className="step">
              <span className="step-num">{s.num}</span>
              <div className="step-title">{s.title}</div>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Morphologies ── */}
      <section className="morpho-section">
        <p className="section-label">Les morphologies</p>
        <h2 className="section-title">
          5 profils, des couleurs<br /><em>sur mesure</em>
        </h2>
        <div className="morpho-cards" style={{ marginTop: 56 }}>
          {Object.entries(BODIES).map(([key, b]) => (
            <div
              key={key}
              className={`morpho-card ${activeMorpho === key ? 'active' : ''}`}
              onClick={() => setActiveMorpho(key)}
            >
              <span className="morpho-icon">{b.icon}</span>
              <div className="morpho-name">{b.name}</div>
              <div className="morpho-dots">
                {b.accent.map((c, i) => (
                  <div key={i} className="morpho-dot" style={{ background: c }} />
                ))}
                <div className="morpho-dot" style={{ background: b.accent[0] + '80' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <h2 className="cta-title">
          Prête à découvrir<br /><em>vos couleurs ?</em>
        </h2>
        <button className="hero-btn" onClick={onStart}>
          Générer ma palette ✦
        </button>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-logo">StylePalette</div>
        <div>Version 2.0 · Votre style, vos couleurs.</div>
      </footer>
    </div>
  );
}
