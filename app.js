import { demoMembers, demoDocuments, demoLogs } from "./demo-data.js";

let members = [...demoMembers];
let documents = [...demoDocuments];
let logs = [...demoLogs];

const $ = (id) => document.getElementById(id);
const now = () => new Date().toLocaleString("id-ID", {dateStyle:"short",timeStyle:"short"});
function addLog(actor, action, result="Berhasil") {
  logs.unshift({time:now(),actor,action,result});
  renderLogs();
  renderDashboard();
}
function renderDashboard() {
  $("memberCount").textContent=members.length;
  $("docCount").textContent=documents.length;
  $("logCount").textContent=logs.length;
  $("incidentCount").textContent=0;
  $("recentLogs").innerHTML=logs.slice(0,5).map(x=>`<div class="activity"><div class="activity-icon">◷</div><div><b>${escapeHtml(x.action)}</b><small>${escapeHtml(x.actor)} · ${escapeHtml(x.result)}</small></div><time>${escapeHtml(x.time)}</time></div>`).join("");
}
function renderMembers(filter="") {
  $("membersTable").innerHTML=members.filter(m=>m.name.toLowerCase().includes(filter.toLowerCase())||m.role.toLowerCase().includes(filter.toLowerCase())).map(m=>`<tr><td><b>${escapeHtml(m.name)}</b></td><td>${escapeHtml(m.role)}</td><td><span class="role-tag">${escapeHtml(m.access)}</span></td><td><span class="status-tag">Contoh</span></td></tr>`).join("");
}
function renderDocuments() {
  $("documentsGrid").innerHTML=documents.map(d=>`<article class="doc-card"><div class="doc-icon">▤</div><h3>${escapeHtml(d.title)}</h3><p>${escapeHtml(d.description)}</p><small>${escapeHtml(d.category)} · Data demo</small></article>`).join("");
}
function renderLogs() {
  $("logsTable").innerHTML=logs.map(x=>`<tr><td>${escapeHtml(x.time)}</td><td>${escapeHtml(x.actor)}</td><td>${escapeHtml(x.action)}</td><td><span class="status-tag">${escapeHtml(x.result)}</span></td></tr>`).join("");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function showPage(page) {
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  const names={dashboard:"Dashboard",members:"Anggota",documents:"Dokumen",logs:"Activity Logs",alerts:"Peringatan",reports:"Laporan Insiden"};
  $("pageTitle").textContent=names[page]||"Dashboard";
  $("sidebar").classList.remove("open");
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("memberSearch").addEventListener("input",e=>renderMembers(e.target.value));
$("addDoc").addEventListener("click",()=>{
  documents.unshift({title:`Dokumen Demo ${documents.length+1}`,description:"Dokumen contoh baru untuk pengujian antarmuka.",category:"Simulasi"});
  renderDocuments(); addLog("Admin Demo","Menambahkan dokumen demo");
});
$("clearLogs").addEventListener("click",()=>{
  logs=[{time:now(),actor:"Admin Demo",action:"Log simulasi direset",result:"Berhasil"}];
  renderLogs();renderDashboard();
});
$("reportForm").addEventListener("submit",e=>{
  e.preventDefault();
  const type=$("reportType").value;
  const desc=$("reportDescription").value.trim();
  if(!type||!desc)return;
  $("reportResult").textContent=`Laporan demo diterima: ${type}. Belum dikirim ke server.`;
  addLog("Pelapor Demo",`Mengirim laporan demo: ${type}`);
  e.target.reset();
});
renderDashboard();renderMembers();renderDocuments();renderLogs();
