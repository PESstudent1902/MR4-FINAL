'use strict';
/* MR404 — DASHBOARD.JS */

let layers    = [];
let startTime = null;
let prevUnlocked = new Set();

// active modal state
let activeLayerId  = null;
let activeSheetIdx = 0;
let sheetCache     = {};  // layerId → [{key,label,data,cols}]

// ── TOAST ─────────────────────────────────────────────────────
function toast(msg, type='', dur=4500){
  const box=document.getElementById('toasts');
  const t=document.createElement('div'); t.className=`toast ${type}`; t.textContent=msg;
  box.appendChild(t);
  setTimeout(()=>{ t.classList.add('dying'); setTimeout(()=>t.remove(),500); }, dur);
}

// ── FLASH ──────────────────────────────────────────────────────
function doFlash(){
  const el=document.getElementById('unlock-flash');
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  setTimeout(()=>el.classList.remove('go'),650);
}

// ── FORMAT ─────────────────────────────────────────────────────
function fmtHMS(s){
  if(s<=0)return'00:00:00';
  return[Math.floor(s/3600),Math.floor(s%3600/60),Math.floor(s%60)].map(v=>String(v).padStart(2,'0')).join(':');
}

// ── TIMERS ─────────────────────────────────────────────────────
function tickNavTimer(){
  if(!startTime)return;
  document.getElementById('nav-timer').textContent=fmtHMS(Math.floor((Date.now()-startTime)/1000));
}
setInterval(tickNavTimer,1000);

function tickCountdowns(){
  layers.filter(l=>!l.unlocked).forEach(l=>{
    if(l.unlocksIn>0){ l.unlocksIn--;
      const el=document.getElementById(`cd-${l.id}`);
      if(el)el.textContent=fmtHMS(l.unlocksIn);
      if(l.unlocksIn===0)pollLayers();
    }
  });
  const next=layers.filter(l=>!l.unlocked).sort((a,b)=>(a.unlocksIn||0)-(b.unlocksIn||0))[0];
  document.getElementById('next-unlock').textContent=next?fmtHMS(next.unlocksIn||0):'ALL UNLOCKED';
}
setInterval(tickCountdowns,1000);

// ── BUILD CARD ────────────────────────────────────────────────
function buildCard(layer){
  const wasUnlocked=prevUnlocked.has(layer.id);
  const card=document.createElement('div');
  card.className=`layer-card ${layer.unlocked?'unlocked':'locked'} scanlines`;
  card.id=`card-${layer.id}`;
  if(layer.unlocked&&!wasUnlocked) card.classList.add('just-unlocked');

  const sheetCount = layer.tables ? layer.tables.length : 1;
  const sheetHint  = sheetCount > 1 ? `<span style="font-family:var(--M);font-size:.52rem;color:var(--cyan2);letter-spacing:2px;">${sheetCount} SHEETS</span>` : '';

  card.innerHTML=`
    <div class="card-corner"></div>
    <div class="card-layer-lbl" style="display:flex;justify-content:space-between;align-items:center;">
      <span>${layer.packageLabel||('LAYER '+layer.id.toUpperCase())}</span>
      ${layer.unlocked?sheetHint:''}
    </div>
    <div class="card-bg-num">${(layer.package||layer.id)[0]}</div>
    <div class="card-icon">${layer.icon}</div>
    <div class="card-name">LAYER ${layer.id.toUpperCase()} — ${layer.name}</div>
    <div class="card-desc">${layer.desc}</div>
    <div class="card-stamp">${layer.unlocked?'DECLASSIFIED':'CLASSIFIED'}</div>`;

  if(layer.unlocked){
    const btn=document.createElement('button');
    btn.className='card-btn';
    btn.textContent='▶  VIEW EVIDENCE';
    btn.onclick=()=>openModal(layer.id);
    card.appendChild(btn);
  } else {
    const lbl=document.createElement('div'); lbl.className='card-countdown-lbl'; lbl.textContent='UNLOCKS IN';
    const cd=document.createElement('div');  cd.className='card-countdown'; cd.id=`cd-${layer.id}`; cd.textContent=fmtHMS(layer.unlocksIn||0);
    card.appendChild(lbl); card.appendChild(cd);
  }
  return card;
}

// ── RENDER CARDS ─────────────────────────────────────────────
function renderCards(){
  const grid=document.getElementById('layers-grid');
  layers.forEach(layer=>{
    const existing=document.getElementById(`card-${layer.id}`);
    const wasUnlocked=prevUnlocked.has(layer.id);
    if(!existing){ grid.appendChild(buildCard(layer)); }
    else if(layer.unlocked&&!wasUnlocked){
      existing.replaceWith(buildCard(layer));
      doFlash();
      toast(`🔓 LAYER ${layer.id.toUpperCase()} — ${layer.name} — DECLASSIFIED`,'ok',6000);
    }
  });

  layers.filter(l=>!l.unlocked).forEach(l=>{
    const el=document.getElementById(`cd-${l.id}`);
    if(el)el.textContent=fmtHMS(l.unlocksIn||0);
  });

  const unlocked=layers.filter(l=>l.unlocked).length;
  document.getElementById('unlock-count').textContent=`${unlocked}/${layers.length} UNLOCKED`;

  if(startTime){
    const pct=Math.min(100,(Date.now()-startTime)/60000/420*100);
    document.getElementById('prog-fill').style.width=pct+'%';
  }

  const next=layers.filter(l=>!l.unlocked).sort((a,b)=>(a.unlocksIn||0)-(b.unlocksIn||0))[0];
  document.getElementById('next-unlock').textContent=next?fmtHMS(next.unlocksIn||0):'ALL UNLOCKED';
}

// ── POLL ──────────────────────────────────────────────────────
async function pollLayers(){
  try{
    const d=await fetch('/api/layers').then(r=>r.json());
    startTime=d.startTime;
    d.layers.forEach(l=>{ if(l.unlocked)prevUnlocked.add(l.id); });
    layers=d.layers;
    renderCards();
  }catch(e){
    document.getElementById('nav-live').textContent='OFFLINE';
    document.getElementById('nav-live').style.color='var(--red)';
  }
}

// ── MODAL ─────────────────────────────────────────────────────
async function openModal(layerId){
  activeLayerId=layerId; activeSheetIdx=0;
  const layer=layers.find(l=>l.id===layerId);
  if(!layer||!layer.unlocked)return;
  document.getElementById('modal-title').textContent=`LAYER ${layerId.toUpperCase()} — ${layer.name}`;
  document.getElementById('modal-rowcount').textContent='';
  document.getElementById('modal-overlay').classList.add('open');

  if(!sheetCache[layerId]){
    document.getElementById('modal-body').innerHTML=`<div style="padding:2rem;font-family:var(--M);font-size:.7rem;color:var(--txt3);">Loading evidence…</div>`;
    try{
      const d=await fetch(`/api/layer/${layerId}/data`).then(r=>r.json());
      sheetCache[layerId]=d.sheets.map(s=>({
        key:s.key, label:s.label,
        data:s.data,
        cols:s.data.length?Object.keys(s.data[0]):[]
      }));
    }catch(e){ toast('Failed to load layer data.','err'); return; }
  }

  renderSheetTabs(layerId);
  renderSheetBody(layerId,0);
}

function renderSheetTabs(layerId){
  const sheets=sheetCache[layerId]||[];
  const tabsEl=document.getElementById('modal-tabs');
  if(sheets.length<=1){
    tabsEl.innerHTML='';
    return;
  }
  tabsEl.innerHTML=sheets.map((s,i)=>
    `<button class="mtab ${i===activeSheetIdx?'active':''}" onclick="switchSheet(${i})">${s.label}</button>`
  ).join('');
}

function switchSheet(idx){
  activeSheetIdx=idx;
  const sheets=sheetCache[activeLayerId]||[];
  document.querySelectorAll('.mtab').forEach((b,i)=>b.classList.toggle('active',i===idx));
  renderSheetBody(activeLayerId,idx);
}

function renderSheetBody(layerId,idx){
  const sheets=sheetCache[layerId]||[];
  const sheet=sheets[idx];
  if(!sheet){ document.getElementById('modal-body').innerHTML='<p class="no-data">No data.</p>'; return; }
  document.getElementById('modal-rowcount').textContent=`${sheet.data.length} ROWS`;

  const body=document.getElementById('modal-body');
  body.innerHTML=`
    <div style="margin-bottom:.8rem;display:flex;align-items:center;gap:1rem;">
      <input class="tbl-filter" type="text" placeholder="🔍 Filter rows…" oninput="filterSheet(this.value,'${layerId}',${idx})" id="filter-${layerId}-${idx}">
      <button class="btn-clr" onclick="exportSheet('${layerId}',${idx})">↓ EXPORT CSV</button>
    </div>
    <div class="tbl-wrap">
      <table class="data-tbl">
        <thead><tr>${sheet.cols.map(c=>`<th>${c.toUpperCase()}</th>`).join('')}</tr></thead>
        <tbody id="tbody-active">${buildRows(sheet.data,sheet.cols)}</tbody>
      </table>
    </div>`;
}

function buildRows(data,cols){
  return data.map(row=>{
    const isFlag=row.Anomaly_Flag&&row.Anomaly_Flag!==null&&row.Anomaly_Flag!='null'
      ||String(row.Notes||'').startsWith('⚠')
      ||String(row.Transponder_Status||'')==='DARK'
      ||String(row.Verified_ID_Check||'')==='FAIL';
    const cells=cols.map(c=>{
      const v=row[c];
      const s=v===null||v===undefined?'':String(v);
      return `<td title="${s.replace(/"/g,'&quot;')}">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</td>`;
    }).join('');
    return `<tr class="${isFlag?'row-flagged':''}">${cells}</tr>`;
  }).join('');
}

function filterSheet(q,layerId,idx){
  const sheets=sheetCache[layerId]||[];
  const sheet=sheets[idx]; if(!sheet)return;
  const lq=q.toLowerCase();
  const filtered=sheet.data.filter(r=>Object.values(r).some(v=>String(v||'').toLowerCase().includes(lq)));
  document.getElementById('tbody-active').innerHTML=buildRows(filtered,sheet.cols);
  document.getElementById('modal-rowcount').textContent=`${filtered.length}/${sheet.data.length} ROWS`;
}

function exportSheet(layerId,idx){
  const sheets=sheetCache[layerId]||[]; const sheet=sheets[idx]; if(!sheet||!sheet.data.length)return;
  const rows=[sheet.cols.join(','),...sheet.data.map(r=>sheet.cols.map(c=>JSON.stringify(r[c]??'')).join(','))];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));
  a.download=`layer${layerId}_${sheet.key}.csv`; a.click();
}

function closeModal(e){
  if(e&&e.target!==document.getElementById('modal-overlay'))return;
  document.getElementById('modal-overlay').classList.remove('open');
  activeLayerId=null; activeSheetIdx=0;
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape')document.getElementById('modal-overlay').classList.remove('open'); });

// ── INIT ──────────────────────────────────────────────────────
(async function(){
  await pollLayers();
  setInterval(pollLayers,10000);
  setInterval(tickNavTimer,1000);
})();
