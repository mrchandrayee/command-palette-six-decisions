const palette = document.getElementById("palette");
const input = document.getElementById("searchInput");
const results = document.getElementById("results");
const openButton = document.getElementById("openButton");
const openState = document.getElementById("openState");
const toast = document.getElementById("toast");

const items = [
  {id:"new-invoice",group:"ACTIONS",title:"New invoice",meta:"Billing",shortcut:"⌘N",keywords:"create add billing invoice",icon:"plus",action:"New invoice"},
  {id:"invite-team",group:"ACTIONS",title:"Invite teammates",meta:"Team",shortcut:"⌘I",keywords:"invite member team users",icon:"users",action:"Invite teammates"},
  {id:"invoices",group:"PAGES",title:"Invoices",meta:"Billing",keywords:"invoice billing payments",icon:"file",action:"Invoices"},
  {id:"inventory",group:"PAGES",title:"Inventory",meta:"Products",keywords:"stock products warehouse",icon:"box",action:"Inventory"},
  {id:"recent-invoice",group:"RECENT",title:"Invoice #1042",meta:"Opened 2h ago",keywords:"recent invoice opened",icon:"clock",action:"Invoice #1042"}
];
const iconPaths = {
  plus:'<path d="M12 5v14M5 12h14"/>',
  users:'<path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7" r="3.5"/><path d="M17 11a3.5 3.5 0 0 0 0-7M21 20v-1.5a4 4 0 0 0-3-3.87"/>',
  file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  box:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
let selectedIndex = 0;
let opened = false;
let query = "";
let toastTimer;

function escapeHTML(value){return value.replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function highlight(text, term){
  if(!term) return escapeHTML(text);
  const safe=escapeHTML(text), lower=safe.toLowerCase(), needle=term.toLowerCase();
  let out="", pos=0, idx;
  while((idx=lower.indexOf(needle,pos))!==-1){out+=safe.slice(pos,idx)+`<mark>${safe.slice(idx,idx+needle.length)}</mark>`;pos=idx+needle.length;}
  return out+safe.slice(pos);
}
function filteredItems(){
  const q=query.trim().toLowerCase();
  if(!q) return items;
  return items.filter(item => `${item.title} ${item.meta} ${item.group} ${item.keywords}`.toLowerCase().includes(q));
}
function render(){
  const filtered=filteredItems();
  if(selectedIndex>=filtered.length) selectedIndex=Math.max(0,filtered.length-1);
  if(!filtered.length){results.innerHTML='<div class="empty">No results. Try “inv”, “team” or “stock”.</div>';return;}
  let html="", lastGroup="";
  filtered.forEach((item,index)=>{
    if(item.group!==lastGroup){html+=`<div class="group-label">${item.group}</div>`;lastGroup=item.group;}
    html+=`<div class="result-row ${index===selectedIndex?"selected":""}" role="option" aria-selected="${index===selectedIndex}" data-index="${index}" tabindex="-1">
      <span class="row-icon"><svg viewBox="0 0 24 24">${iconPaths[item.icon]}</svg></span>
      <span class="row-title">${highlight(item.title,query.trim())}</span>
      <span class="row-meta">${escapeHTML(item.meta)}</span>
      ${item.shortcut?`<kbd class="row-shortcut">${item.shortcut}</kbd>`:(index===selectedIndex?'<span class="row-state">↵</span>':'')}
    </div>`;
  });
  results.innerHTML=html;
  results.querySelectorAll(".result-row").forEach(row=>{
    row.addEventListener("mouseenter",()=>{selectedIndex=Number(row.dataset.index);render();});
    row.addEventListener("click",()=>activate(Number(row.dataset.index)));
  });
}
function openPalette(){
  opened=true;palette.classList.remove("closed");openState.textContent="Palette open · type to filter · ↑ ↓ to navigate · Enter to open";
  input.value=query;render();setTimeout(()=>input.focus(),30);
}
function closePalette(){
  opened=false;palette.classList.add("closed");openState.textContent="Palette closed · press ⌘K or click Open command palette";
}
function activate(index){
  const item=filteredItems()[index];if(!item)return;
  openState.textContent=`Opened: ${item.action}`;
  showToast(`${item.action} · demo action`);
  closePalette();
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function setQuery(value){query=value;selectedIndex=0;render();}
input.addEventListener("input",()=>setQuery(input.value));
openButton.addEventListener("click",()=>{if(opened)closePalette();else openPalette();});
document.addEventListener("keydown",event=>{
  const mac=event.metaKey||event.ctrlKey;
  if(mac&&event.key.toLowerCase()==="k"){event.preventDefault();opened?closePalette():openPalette();return;}
  if(!opened)return;
  if(event.key==="Escape"){event.preventDefault();closePalette();return;}
  const list=filteredItems();
  if(event.key==="ArrowDown"){event.preventDefault();selectedIndex=Math.min(selectedIndex+1,list.length-1);render();return;}
  if(event.key==="ArrowUp"){event.preventDefault();selectedIndex=Math.max(0,selectedIndex-1);render();return;}
  if(event.key==="Enter"){event.preventDefault();activate(selectedIndex);return;}
  if(mac&&event.key.toLowerCase()==="n"){event.preventDefault();showToast("New invoice shortcut · demo action");closePalette();return;}
  if(mac&&event.key.toLowerCase()==="i"){event.preventDefault();showToast("Invite teammates shortcut · demo action");closePalette();return;}
});
document.addEventListener("click",event=>{
  if(opened&&!event.target.closest(".palette")&&!event.target.closest("#openButton"))closePalette();
});
render();
closePalette();
