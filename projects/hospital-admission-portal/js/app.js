const C = window.PORTAL_CONFIG || {};
const LIVE = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY);
const KEY = "hp_patients";
const hdr = t => ({ apikey: C.SUPABASE_ANON_KEY, Authorization: "Bearer " + (t || C.SUPABASE_ANON_KEY), "Content-Type": "application/json" });

async function savePatient(p) {
  if (!LIVE) { const a = JSON.parse(localStorage.getItem(KEY) || "[]"); a.push(p); localStorage.setItem(KEY, JSON.stringify(a)); return; }
  const r = await fetch(C.SUPABASE_URL + "/rest/v1/patients", { method: "POST", headers: { ...hdr(), Prefer: "return=minimal" }, body: JSON.stringify(p) });
  if (!r.ok) throw new Error("Could not save. Check config.js and database/setup.sql.");
}
async function staffLogin(email, pw) {
  const r = await fetch(C.SUPABASE_URL + "/auth/v1/token?grant_type=password", { method: "POST", headers: { apikey: C.SUPABASE_ANON_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ email, password: pw }) });
  if (!r.ok) throw new Error("Login failed");
  return (await r.json()).access_token;
}
async function listPatients(token) {
  if (!LIVE) return JSON.parse(localStorage.getItem(KEY) || "[]");
  const r = await fetch(C.SUPABASE_URL + "/rest/v1/patients?select=*&order=created_at.desc", { headers: hdr(token) });
  if (!r.ok) throw new Error("Not allowed or table missing");
  return r.json();
}
async function setStatus(ref, status, token) {
  if (!LIVE) { const a = JSON.parse(localStorage.getItem(KEY) || "[]"); a.forEach(p => { if (p.ref === ref) p.status = status; }); localStorage.setItem(KEY, JSON.stringify(a)); return; }
  await fetch(C.SUPABASE_URL + "/rest/v1/patients?ref=eq." + encodeURIComponent(ref), { method: "PATCH", headers: hdr(token), body: JSON.stringify({ status }) });
}
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
document.querySelectorAll(".mode").forEach(e => e.textContent = LIVE ? "Live database connected" : "Demo mode: data stays in this browser only");
