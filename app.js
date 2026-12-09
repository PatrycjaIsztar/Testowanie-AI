const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const pages = {home:"Dzień dobry! 👋",lights:"Oświetlenie",gate:"Brama i garaż",remote:"Pilot TV",devices:"Urządzenia",automation:"Automatyzacje",settings:"Ustawienia"};
function navigate(name){$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));$("#pageTitle").textContent=pages[name]||"Smart Home";$("#sidebar").classList.remove("open");window.scrollTo(0,0)}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));

const rooms=[{name:"Salon",icon:"🛋️",on:true,level:75},{name:"Kuchnia",icon:"🍽️",on:true,level:90},{name:"Sypialnia",icon:"🛏️",on:false,level:45},{name:"Łazienka",icon:"🛁",on:false,level:60}];
function save(){localStorage.setItem("sh-rooms",JSON.stringify(rooms))}
try{const saved=JSON.parse(localStorage.getItem("sh-rooms"));if(Array.isArray(saved)&&saved.length===rooms.length)saved.forEach((r,i)=>Object.assign(rooms[i],r))}catch(e){}
function renderRooms(){const grid=$("#roomGrid");grid.innerHTML="";rooms.forEach((r,i)=>{const card=document.createElement("article");card.className="room-card";card.innerHTML=`<div class="room-head"><h3>${r.icon} &nbsp;${r.name}</h3><label class="switch"><input type="checkbox" ${r.on?"checked":""} aria-label="Włącz światło ${r.name}"><span></span></label></div><div class="room-state">${r.on?"● Światło włączone":"○ Światło wyłączone"}</div><div class="range-row"><span>Jasność</span><input type="range" min="0" max="100" value="${r.level}" ${r.on?"":"disabled"}><b>${r.level}%</b></div>`;const toggle=$("input[type=checkbox]",card),range=$("input[type=range]",card),val=$("b",card),state=$(".room-state",card);toggle.addEventListener("change",()=>{r.on=toggle.checked;renderRooms();updateSummary();save();log(`${r.name} – światło`,r.on?"Włączone":"Wyłączone")});range.addEventListener("input",()=>{r.level=+range.value;val.textContent=r.level+"%";save()});grid.append(card)});updateSummary()}
function updateSummary(){const on=rooms.filter(r=>r.on).length;$("#lightsSummary").textContent=`${on} z ${rooms.length} pomieszczeń włączone`;$("#allLights").textContent=on===0?"Włącz wszystkie":"Wyłącz wszystkie"}
$("#allLights").addEventListener("click",()=>{const turnOn=rooms.every(r=>!r.on);rooms.forEach(r=>r.on=turnOn);renderRooms();save();log("Oświetlenie",turnOn?"Włączono wszystkie światła":"Wyłączono wszystkie światła")});
function log(title,detail){const item=document.createElement("div");item.className="event";item.innerHTML=`<span class="event-icon">✦</span><div><b>${title}</b><small>${detail} • przed chwilą</small></div>`;$("#events").prepend(item);while($("#events").children.length>5)$("#events").lastElementChild.remove()}
renderRooms();

let gateOpen=false,gateMoving=false;
function gateRender(){const state=$("#gateState"),pill=$("#gatePill"),btn=$("#gateToggle");state.textContent=gateMoving?"Brama zatrzymana":gateOpen?"Brama jest otwarta":"Brama jest zamknięta";pill.textContent=gateOpen?"● OTWARTA":"● ZAMKNIĘTA";pill.style.color=gateOpen?"#42d69a":"#b9a9ff";btn.textContent=gateOpen?"Zamknij bramę":"Otwórz bramę";$("#gateSummary").textContent=gateOpen?"Aktualnie otwarta":"Aktualnie zamknięta"}
$("#gateToggle").addEventListener("click",()=>{gateOpen=!gateOpen;gateMoving=false;$("#gateTime").textContent=new Date().toLocaleTimeString("pl-PL",{hour:"2-digit",minute:"2-digit"});gateRender();log("Brama wjazdowa",gateOpen?"Otwarta (symulacja)":"Zamknięta (symulacja)")});
$("#gateStop").addEventListener("click",()=>{gateMoving=true;$("#gateState").textContent="Symulacja zatrzymana";log("Brama wjazdowa","Zatrzymano (symulacja)")});gateRender();

$$("[data-command]").forEach(btn=>btn.addEventListener("click",()=>{const cmd=btn.dataset.command;$("#remoteDisplay").textContent=`Ostatni przycisk: ${cmd}`;log("Pilot TV",`Naciśnięto: ${cmd}`)}));
$("#sceneBtn").addEventListener("click",()=>{rooms.forEach(r=>{r.on=r.name==="Salon";if(r.on)r.level=35});renderRooms();save();log("Scena: Wieczorny relaks","Salon włączony na 35%, pozostałe światła wyłączone")});
