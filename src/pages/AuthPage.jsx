import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage({ onClose }) {
  const { login, register } = useAuth();
  const [mode,    setMode]    = useState('login');
  const [form,    setForm]    = useState({ name: '', email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async e => {
    e.preventDefault();
    setError(''); setLoading(true);
    const res = mode === 'login'
      ? login(form.email, form.password)
      : register(form.name, form.email, form.password);
    setLoading(false);
    if (res.error) setError(res.error);
    else onClose?.();
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-card" onClick={e => e.stopPropagation()}>
        <div className="auth-logo">✦ Style<em>Palette</em></div>

        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Connexion
          </button>
          <button
            className={mode === 'register' ? 'active' : ''}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Créer un compte
          </button>
        </div>

        <form onSubmit={handle}>
          {mode === 'register' && (
            <div className="field">
              <label>Prénom</label>
              <input
                type="text" placeholder="Ton prénom" required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
          )}
          <div className="field">
            <label>Email</label>
            <input
              type="email" placeholder="ton@email.com" required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Mot de passe</label>
            <input
              type="password" placeholder="••••••••" required minLength={6}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? '…' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        <button className="auth-guest" onClick={onClose}>
          Continuer sans compte →
        </button>
      </div>
    </div>
  );
}
