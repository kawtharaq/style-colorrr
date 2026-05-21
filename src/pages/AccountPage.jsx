import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { EYES, SKINS } from '../data/constants';
import { buildColors } from '../utils/colorUtils';

export default function AccountPage({ onClose, onRegenerate }) {
  const { user, logout, toggleFavorite, isFavorite } = useAuth();
  const [tab, setTab] = useState('history');

  if (!user) return null;

  const history   = user.history || [];
  const favorites = history.filter(h => isFavorite(h.id));

  const handleRegenerate = entry => {
    const eye    = EYES.find(e => e.hex === entry.eye.hex) || entry.eye;
    const skin   = SKINS.find(s => s.hex === entry.skin.hex) || entry.skin;
    const colors = buildColors(eye, skin, entry.body);
    onRegenerate({ eye, skin, body: entry.body, colors });
    onClose();
  };

  const formatDate = iso => {
    const d = new Date(iso);
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const PaletteRow = ({ entry }) => (
    <div className="history-item">
      <div className="history-swatches">
        {entry.colors.map((hex, i) => (
          <div key={i} className="h-dot" style={{ background: hex }} />
        ))}
      </div>
      <div className="history-info">
        <div className="history-label">{entry.label}</div>
        <div className="history-date">{formatDate(entry.date)}</div>
      </div>
      <div className="history-actions">
        <button
          className={`fav-btn-sm ${isFavorite(entry.id) ? 'faved' : ''}`}
          onClick={() => toggleFavorite(entry.id)}
          title="Favori"
        >
          {isFavorite(entry.id) ? '♥' : '♡'}
        </button>
        <button className="regen-btn" onClick={() => handleRegenerate(entry)}>
          ↻ Ré-générer
        </button>
      </div>
    </div>
  );

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="account-panel" onClick={e => e.stopPropagation()}>
        <div className="account-header">
          <div className="account-avatar">{user.name[0].toUpperCase()}</div>
          <div>
            <div className="account-name">{user.name}</div>
            <div className="account-email">{user.email}</div>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="account-stats">
          <div className="stat-box">
            <div className="stat-num">{history.length}</div>
            <div className="stat-label">Palettes générées</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">{favorites.length}</div>
            <div className="stat-label">Favoris</div>
          </div>
        </div>

        <div className="tabs" style={{ marginBottom: '1rem' }}>
          <button
            className={`tab ${tab === 'history' ? 'active' : ''}`}
            onClick={() => setTab('history')}
          >
            Historique
          </button>
          <button
            className={`tab ${tab === 'favorites' ? 'active' : ''}`}
            onClick={() => setTab('favorites')}
          >
            Favoris ♥
          </button>
        </div>

        <div className="account-list">
          {tab === 'history' && (
            history.length === 0
              ? <div className="empty-state">Aucune palette générée encore.<br />Lance-toi !</div>
              : history.map((entry, i) => <PaletteRow key={i} entry={entry} />)
          )}
          {tab === 'favorites' && (
            favorites.length === 0
              ? <div className="empty-state">Aucun favori pour l'instant.<br />Clique sur ♡ pour en ajouter.</div>
              : favorites.map((entry, i) => <PaletteRow key={i} entry={entry} />)
          )}
        </div>

        <button className="logout-btn" onClick={() => { logout(); onClose(); }}>
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
