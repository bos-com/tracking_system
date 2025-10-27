const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function authHeaders(){
  const token = localStorage.getItem('token');
  return { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' };
}

export async function createTrack(data){
  const r = await fetch(`${API}/tracks`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) });
  return r.json();
}
export async function getTracks(){ const r = await fetch(`${API}/tracks`, { headers: authHeaders() }); return r.json(); }
export async function updateTrack(id, data){ const r = await fetch(`${API}/tracks/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }); return r.json(); }
export async function deleteTrack(id){ const r = await fetch(`${API}/tracks/${id}`, { method: 'DELETE', headers: authHeaders() }); return r.json(); }
