import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import AdminFamilies from './pages/AdminFamilies';
import FamilyDashboard from './pages/FamilyDashboard';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const s = localStorage.getItem('cf_user');
    if (s) setUser(JSON.parse(s));
  }, []);

  if (!user) return <Login onLogin={(u) => { setUser(u); localStorage.setItem('cf_user', JSON.stringify(u)); }} />;

  // choose view
  if (user.role === 'admin') return <AdminFamilies user={user} onLogout={() => { setUser(null); localStorage.removeItem('cf_user'); }} />;
  // otherwise show first family dashboard (simplificação)
  const familyId = (user.families && user.families[0]) || null;
  return <FamilyDashboard user={user} familyId={familyId} onLogout={() => { setUser(null); localStorage.removeItem('cf_user'); }} />;
}

export default App;
