const API = 'http://localhost:4000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('cf_access');
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

export async function login(email, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function fetchFamilies() {
  const res = await fetch(`${API}/families`, { headers: getAuthHeaders() });
  return res.json();
}

export async function fetchFamilyMembers(familyId) {
  const res = await fetch(`${API}/families/${familyId}/members`, { headers: getAuthHeaders() });
  return res.json();
}

export async function fetchEntries(familyId, month) {
  const url = `${API}/entries/${familyId}${month ? `?month=${month}` : ''}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  return res.json();
}

export async function createEntry(familyId, payload) {
  const res = await fetch(`${API}/entries/${familyId}`, { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(payload) });
  return res.json();
}
