import { useState, createContext, useContext } from 'react';

const AuthContext = createContext(null);

function getUsers() {
  try { return JSON.parse(localStorage.getItem('sp_users') || '{}'); } catch { return {}; }
}
function saveUsers(users) {
  try { localStorage.setItem('sp_users', JSON.stringify(users)); } catch {}
}
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('sp_current') || 'null'); } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser);

  const register = (name, email, password) => {
    const users = getUsers();
    if (users[email]) return { error: 'Email déjà utilisé' };
    const newUser = {
      id: Date.now().toString(),
      name, email,
      createdAt: new Date().toISOString(),
      history: [],
      favorites: [],
    };
    users[email] = { ...newUser, password };
    saveUsers(users);
    const { password: _, ...safe } = users[email];
    localStorage.setItem('sp_current', JSON.stringify(safe));
    setUser(safe);
    return { success: true };
  };

  const login = (email, password) => {
    const users = getUsers();
    const found = users[email];
    if (!found) return { error: 'Email introuvable' };
    if (found.password !== password) return { error: 'Mot de passe incorrect' };
    const { password: _, ...safe } = found;
    localStorage.setItem('sp_current', JSON.stringify(safe));
    setUser(safe);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('sp_current');
    setUser(null);
  };

  const addToHistory = (entry) => {
    if (!user) return;
    const users = getUsers();
    const u = users[user.email];
    if (!u) return;
    u.history = [entry, ...(u.history || [])].slice(0, 20);
    saveUsers(users);
    const { password: _, ...safe } = u;
    localStorage.setItem('sp_current', JSON.stringify(safe));
    setUser(safe);
  };

  const toggleFavorite = (paletteId) => {
    if (!user) return;
    const users = getUsers();
    const u = users[user.email];
    if (!u) return;
    const favs = u.favorites || [];
    u.favorites = favs.includes(paletteId)
      ? favs.filter(id => id !== paletteId)
      : [paletteId, ...favs];
    saveUsers(users);
    const { password: _, ...safe } = u;
    localStorage.setItem('sp_current', JSON.stringify(safe));
    setUser(safe);
  };

  const isFavorite = (paletteId) => (user?.favorites || []).includes(paletteId);

  return (
    <AuthContext.Provider value={{ user, register, login, logout, addToHistory, toggleFavorite, isFavorite }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
