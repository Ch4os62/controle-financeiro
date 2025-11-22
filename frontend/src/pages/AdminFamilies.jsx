import React, { useEffect, useState } from 'react';
import { fetchFamilies } from '../api';

export default function AdminFamilies({ user, onLogout }) {
  const [families, setFamilies] = useState([]);

  useEffect(() => {
    fetchFamilies().then(r => {
      if (r.families) setFamilies(r.families);
    });
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>Admin - Famílias</h2>
      <div>Usuário: {user.name} ({user.email})</div>
      <button onClick={onLogout}>Logout</button>
      <ul>
        {families.map(f => (
          <li key={f.id}>
            {f.name} (criado: {new Date(f.created_at).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
}
