// Onboarding MOCKUP. Spliced inside app.js's closure at load time by onboarding-mockup.html (live app.js is untouched).
// Loaded only by onboarding-mockup.html. Never calls save(): nothing is written to your real Atlas data.
(function(){
const PRE = {};          // code -> {v,u,lv} prefill from photo scan
const TICK = {};         // code -> Set of ticked sites (mock only)
let PATH = 'pick';
const dots = n => `<div class="onbdots">${[1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
const step = (n, opt) => `${dots(n)}<div class="pkstep">Step ${n} of 4${opt?' · optional':''}</div>`;
const go = h => location.hash = '#/onb/'+h;

function s1(){ endPick();
  openSheet(`${step(1)}<div class="onbhero"><div class="logo" role="img" aria-label="Atlas"><span aria-hidden="true">Atl<svg class="la"><use href="#lgA"/></svg>s</span></div></div>
   <h2>Welcome to Atlas</h2><div class="sub onbline">A travel leaderboard with your friends: every country gets a score, and whoever has explored it most takes the #1 spot.</div>
   <div class="onbfacts"><div>🌍<b>Per-country score</b><small>time there + places seen</small></div><div>👑<b>Beat friends</b><small>claim #1 spots</small></div><div>🏛️<b>Collect sites</b><small>UNESCO &amp; parks</small></div></div>
   <h3 class="lbl">How do you want to start?</h3>
   <button class="qstart" id="oPick">${ico('globe',18,2.4)}<span><b>Pick countries</b><small>Search or tap the map, about a minute</small></span><em>›</em></button>
   <button class="qstart" id="oScan"><span style="flex:none;font-size:20px">📷</span><span><b>Scan photo locations</b><small>We read GPS + dates on your phone, nothing uploaded</small></span><em>›</em></button>
   <button class="btn ghost" id="oSkip">Just look around</button>`, innerWidth<900?'half pick':'full pick');
  $('#oPick').onclick=()=>{ PATH='pick'; go('2'); }; $('#oScan').onclick=()=>{ PATH='scan'; go('scan'); }; $('#oSkip').onclick=()=>{ endPick(); location.hash='#/'; };
}
function s2(){ if(!PICK) PICK=new Set(); document.body.classList.add('picking'); pickLayer();
  openSheet(`${step(2)}<h2>Where have you been?</h2><div class="sub">Search, or tap countries on the map.</div>
   <div class="pksearch">${ico('globe',18,2.2)}<input id="pkQ" type="search" placeholder="Search a country…" autocomplete="off"></div><div id="pkRes"></div>
   <h3 class="lbl">Picked <em class="cnt" id="pkN">0</em></h3><div id="pkSel" class="pksel"></div>
   <button class="btn" id="pkGo"><span>Pick at least one</span></button><button class="btn ghost" id="oBack">‹ Back</button>`, innerWidth<900?'half pick':'full pick');
  $('#pkQ').oninput=e=>pkSearch(e.target.value);
  $('#pkQ').onkeydown=e=>{ if(e.key==='Enter'){ const b=$('#pkRes .pkres'); if(b) b.click(); } };
  $('#pkGo').onclick=()=>{ if(PICK.size) go('3'); }; $('#oBack').onclick=()=>go('1');
  drawPicked();
}
function sScan(){ endPick();
  openSheet(`${step(2)}<h2>Scan photo locations</h2><div class="sub">Pick photos from your trips. We find the countries and how long you stayed.</div>
   <label class="scanbox" for="oFiles"><div style="font-size:30px">📷</div><b>Choose photos</b><div class="sub" style="margin-top:4px">🔒 Photos stay on your phone. Only GPS + date are read, right here; nothing is uploaded.</div></label>
   <input type="file" id="oFiles" accept="image/*,.heic,.heif,image/heic,image/heif" multiple class="hidden"><div id="scanOut"></div>
   <button class="btn ghost" id="oDemo">Try with sample photos (mockup)</button><button class="btn ghost" id="oBack">‹ Back</button>`, 'full pick');
  $('#oBack').onclick=()=>go('1');
  const land = trips => { PICK=new Set(); trips.forEach(t=>{ const c=normCode(t.c); PICK.add(c); const wk=Math.max(1,Math.round(((t.end-t.start)/864e5+1)/7)); const p=PRE[c]; PRE[c]={v:(p?p.v:0)+wk,u:'w',lv:false}; }); go('3'); };
  $('#oDemo').onclick=()=>{ const d=(s,e)=>({start:new Date(s),end:new Date(e)}); land([{c:'ITA',...d('2024-06-01','2024-06-15')},{c:'PRT',...d('2024-09-03','2024-09-10')},{c:'JPN',...d('2025-03-20','2025-04-12')}]); };
  $('#oFiles').onchange = async e => { // same reading + grouping as scanForm() in app.js
    const files=[...e.target.files], out=$('#scanOut'); out.innerHTML=`<div class="sub" style="margin-top:12px">Reading ${files.length} photos…</div>`; const pts=[];
    for(const f of files){ try{ const d=await exifr.parse(f,{gps:true,pick:['DateTimeOriginal','CreateDate','latitude','longitude','GPSLatitude','GPSLongitude','GPSLatitudeRef','GPSLongitudeRef']});
      if(d&&d.latitude!=null){ const c=countryAt(d.latitude,d.longitude); if(c) pts.push({c,t:new Date(d.DateTimeOriginal||d.CreateDate||f.lastModified)}); } }catch(err){} }
    pts.sort((a,b)=>a.t-b.t); const trips=[]; pts.forEach(p=>{ const l=trips[trips.length-1]; if(l&&l.c===p.c&&(p.t-l.end)<=3*864e5){ l.end=p.t; } else trips.push({c:p.c,start:p.t,end:p.t}); });
    if(!trips.length){ out.innerHTML=`<div class="card" style="margin-top:12px">No location data found. Try originals from your camera roll, or pick countries instead.</div>`; return; }
    land(trips); };
}
function s3(){ if(!PICK||!PICK.size) return go('2'); document.body.classList.remove('picking'); pickLayer();
  const l=[...PICK], U=lv=>lv?[['m','months'],['y','years']]:[['w','weeks'],['m','months']];
  const opts=(lv,sel)=>U(lv).map(([v,t])=>`<option value="${v}"${v===(sel||(lv?'y':'w'))?' selected':''}>${t}</option>`).join('');
  const scanned = Object.keys(PRE).length && PATH==='scan';
  openSheet(`${step(3)}<h2>How long were you there?</h2><div class="sub">${scanned?'Filled in from your photos. Adjust anything that looks off.':'Rough is fine. Mark where you lived. Edit later anytime.'}</div>
   <div class="pkdet">${l.map(c=>{ const p=PRE[c]||{v:1,u:'w',lv:false}; return `<div class="card pkd" data-c="${c}"><div class="row">${flagImg(c,26)}<b>${esc(cname(c))}</b>${PRE[c]?'<em class="onbtag">📷 from photos</em>':''}</div><div class="pkf"><input type="number" class="pkn" min="1" step="1" value="${p.v}" inputmode="numeric" aria-label="How long"><select class="pku" aria-label="Unit">${opts(p.lv,p.u)}</select><label class="pkl"><input type="checkbox" class="pklv"${p.lv?' checked':''}> Lived here</label></div></div>`; }).join('')}</div>
   <button class="btn" id="oNext">Next: sites you've seen</button><button class="btn ghost" id="oBack">‹ Back</button>`, 'full pick');
  body.querySelectorAll('.pklv').forEach(cb=>cb.onchange=()=>{ const d=cb.closest('.pkd'); d.querySelector('.pku').innerHTML=opts(cb.checked); d.querySelector('.pkn').value=1; });
  const keep=()=>body.querySelectorAll('.pkd').forEach(d=>PRE[d.dataset.c]={v:+d.querySelector('.pkn').value||1,u:d.querySelector('.pku').value,lv:d.querySelector('.pklv').checked});
  $('#oNext').onclick=()=>{ keep(); go('4'); }; $('#oBack').onclick=()=>{ keep(); go(PATH==='scan'?'scan':'2'); };
}
function parksOf(c){ if(c==='USA') return (window.US_NP||[]).slice(); const np=(window.NAT_PARKS||{})[c]; return np?np.list.slice():(typeof natSitesOf==='function'?natSitesOf(c):[]); }
function s4(){ if(!PICK||!PICK.size) return go('2'); const l=[...PICK];
  const chips=(c,list,col)=>list.map(n=>`<button type="button" class="pcard${(TICK[c]||new Set()).has(n)?' on':''}" data-c="${c}" data-p="${esc(n)}" style="--c:${col};--l:${mix(col,.85)}"><span class="pchk">✓</span>${esc(n)}</button>`).join('');
  openSheet(`${step(4,1)}<h2>Seen any famous sites?</h2><div class="sub">Tick UNESCO sites and national parks. They boost your country score. Skip if you'd rather do it later.</div>
   <div class="onbsites">${l.map((c,i)=>{ const un=whcOf(c), pk=parksOf(c).filter(x=>!un.includes(x)); return `<details class="pgrp card"${i===0?' open':''}><summary><span class="gl">${flagImg(c,22)} ${esc(cname(c))}</span><span class="gc" data-n="${c}">0</span></summary>
     ${un.length?`<h3 class="lbl">🏛️ UNESCO sites</h3><div class="pchips">${chips(c,un,TYPES.UNESCO.c)}</div>`:''}${pk.length?`<h3 class="lbl">🌲 National parks</h3><div class="pchips">${chips(c,pk,TYPES['National park'].c)}</div>`:''}${!un.length&&!pk.length?'<div class="sub">No sites listed yet.</div>':''}</details>`; }).join('')}</div>
   <button class="btn" id="oDone">Finish</button><button class="btn ghost" id="oSkip4">Skip for now</button>`, 'full pick');
  const cnt=c=>{ const e=body.querySelector(`.gc[data-n="${c}"]`); if(e) e.textContent=(TICK[c]||new Set()).size; };
  body.querySelectorAll('.onbsites .pcard').forEach(b=>b.onclick=()=>{ const c=b.dataset.c; TICK[c]=TICK[c]||new Set(); TICK[c].has(b.dataset.p)?TICK[c].delete(b.dataset.p):TICK[c].add(b.dataset.p); b.classList.toggle('on'); cnt(c); });
  l.forEach(cnt);
  const fin=()=>{ const n=Object.values(TICK).reduce((a,s)=>a+s.size,0); endPick(); location.hash='#/'; toast(`Mockup: ${l.length} countries${n?`, ${n} sites`:''} would be saved. Nothing was written.`); };
  $('#oDone').onclick=fin; $('#oSkip4').onclick=fin;
}
const R = {'1':s1,'2':s2,'scan':sScan,'3':s3,'4':s4};
const orig = route;
route = function(){ const h=location.hash.replace(/^#\/?/,'').split('/'); if(h[0]==='onb'){ (R[h[1]]||s1)(); return; } if(h[0]==='start') { location.replace('#/onb/1'); return; } return orig.apply(this,arguments); };
window.__onb = { pickToggle, get PICK(){ return PICK; } }; // init in app.js calls route() once the map data is in
})();
