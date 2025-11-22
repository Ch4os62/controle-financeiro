import React, { useEffect, useState } from 'react';
import { fetchEntries, fetchFamilyMembers, createEntry } from '../api';
import EntriesTable from '../components/EntriesTable';
import KPICards from '../components/KPICards';

export default function FamilyDashboard({ user, familyId, onLogout }) {
  const [entries, setEntries] = useState([]);
  const [members, setMembers] = useState([]);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
  });

  useEffect(()=> {
    if (!familyId) return;
    fetchEntries(familyId, month).then(r => { if (r.entries) setEntries(r.entries); });
    fetchFamilyMembers(familyId).then(r => { if (r.members) setMembers(r.members); });
  }, [familyId, month]);

  async function addSampleEntry() {
    const payload = {
      owner_user_id: user.sub,
      amount: 50,
      type: 'saida',
      description: 'Lanche',
    };
    const r = await createEntry(familyId, payload);
    if (r.entry) setEntries(prev => [r.entry, ...prev]);
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Dashboard - Família</h2>
      <div>Usuário: {user.name} ({user.role})</div>
      <button onClick={onLogout}>Logout</button>
      <div style={{ marginTop: 12 }}>
        <label>Mês:</label>
        <input type="month" value={month} onChange={e=>setMonth(e.target.value)} />
      </div>
      <KPICards entries={entries} />
      <button onClick={addSampleEntry}>Adicionar exemplo de gasto (50)</button>
      <EntriesTable entries={entries} currentUser={user} />
    </div>
  );
}
