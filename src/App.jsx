import { useState } from 'react';
import { AuthProvider } from './hooks/useAuth';
import LandingPage from './pages/LandingPage';
import HomePage    from './pages/HomePage';
import ResultPage  from './pages/ResultPage';
import AuthPage    from './pages/AuthPage';
import AccountPage from './pages/AccountPage';
import './App.css';

export default function App() {
  const [page,        setPage]        = useState('landing');
  const [paletteData, setPaletteData] = useState(null);
  const [showAuth,    setShowAuth]    = useState(false);
  const [showAccount, setShowAccount] = useState(false);

  const handleGenerate = data => {
    setPaletteData(data);
    setPage('result');
  };

  const handleRegenerate = data => {
    setPaletteData(data);
    setPage('result');
  };

  // Called from any "Mon compte" button
  // If user is logged in → show account panel
  // If 'back' signal → go back to landing
  const handleOpenAuth = user => {
    if (user === 'back') { setPage('landing'); return; }
    if (user) setShowAccount(true);
    else setShowAuth(true);
  };

  return (
    <AuthProvider>
      <div className="app-root">
        {page === 'landing' && (
          <LandingPage
            onStart={() => setPage('measures')}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {page === 'measures' && (
          <HomePage
            onGenerate={handleGenerate}
            onOpenAuth={handleOpenAuth}
            onBack={() => setPage('landing')}
          />
        )}

        {page === 'result' && paletteData && (
          <ResultPage
            data={paletteData}
            onBack={() => setPage('measures')}
          />
        )}

        {showAuth && (
          <AuthPage onClose={() => setShowAuth(false)} />
        )}

        {showAccount && (
          <AccountPage
            onClose={() => setShowAccount(false)}
            onRegenerate={handleRegenerate}
          />
        )}
      </div>
    </AuthProvider>
  );
}
