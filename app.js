const tournaments = [
  {id:1,mode:"Solo",name:"Solo Survival Cup",date:"Schedule to be announced",fee:"₹0",prize:"₹0",slots:"0 / 48",note:"Practice event"},
  {id:2,mode:"Duo",name:"Duo Clash",date:"Schedule to be announced",fee:"₹0",prize:"₹0",slots:"0 / 24",note:"Practice event"},
  {id:3,mode:"Squad",name:"Squad Championship",date:"Schedule to be announced",fee:"₹0",prize:"₹0",slots:"0 / 12",note:"Practice event"}
];
const grid=document.getElementById("tournamentGrid");
function render(mode="All"){
  const list=tournaments.filter(t=>mode==="All"||t.mode===mode);
  grid.innerHTML=list.map(t=>`<article class="tour-card"><div class="tour-top"><span class="mode">${t.mode.toUpperCase()} MODE</span><span class="status">DEMO</span></div><h3>${t.name}</h3><p>${t.date} · ${t.note}</p><div class="tour-meta"><div><small>ENTRY FEE</small><b>${t.fee}</b></div><div><small>PRIZE POOL</small><b>${t.prize}</b></div><div><small>AVAILABLE SLOTS</small><b>${t.slots}</b></div><div><small>FORMAT</small><b>${t.mode}</b></div></div><button class="btn btn-outline" data-join="${t.id}">View details ↗</button></article>`).join("");
}
render();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.mode)}));
const dialog=document.getElementById("loginDialog");
document.getElementById("loginBtn").onclick=()=>dialog.showModal();
document.getElementById("closeDialog").onclick=()=>dialog.close();
document.getElementById("demoLogin").onclick=()=>{showToast("Demo only. Firebase login is not connected yet.");dialog.close()};
document.addEventListener("click",e=>{if(e.target.matches("[data-join]"))showToast("Tournament details will be enabled after backend setup.")});
document.getElementById("menuBtn").onclick=()=>document.querySelector(".topbar nav").classList.toggle("open");
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}