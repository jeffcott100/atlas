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
  const land = trips => { PICK=new Set(); trips.forEach(t=>{ const c=normCode(t.c); PICK.add(c); const wk=Math.max(1,Math.round(((t.end-t.start)/864e5+1)/7)); const p=PRE[c]; PRE[c]={...DEF(),scan:true,tn:(p?p.tn+1:1),tv:(p?p.tv:0)+wk,tu:'w'}; }); go('3'); };
  $('#oDemo').onclick=()=>{ const d=(s,e)=>({start:new Date(s),end:new Date(e)}); land([{c:'ITA',...d('2024-06-01','2024-06-15')},{c:'PRT',...d('2024-09-03','2024-09-10')},{c:'JPN',...d('2025-03-20','2025-04-12')}]); };
  $('#oFiles').onchange = async e => { // same reading + grouping as scanForm() in app.js
    const files=[...e.target.files], out=$('#scanOut'); out.innerHTML=`<div class="sub" style="margin-top:12px">Reading ${files.length} photos…</div>`; const pts=[];
    for(const f of files){ try{ const d=await exifr.parse(f,{gps:true,pick:['DateTimeOriginal','CreateDate','latitude','longitude','GPSLatitude','GPSLongitude','GPSLatitudeRef','GPSLongitudeRef']});
      if(d&&d.latitude!=null){ const c=countryAt(d.latitude,d.longitude); if(c) pts.push({c,t:new Date(d.DateTimeOriginal||d.CreateDate||f.lastModified)}); } }catch(err){} }
    pts.sort((a,b)=>a.t-b.t); const trips=[]; pts.forEach(p=>{ const l=trips[trips.length-1]; if(l&&l.c===p.c&&(p.t-l.end)<=3*864e5){ l.end=p.t; } else trips.push({c:p.c,start:p.t,end:p.t}); });
    if(!trips.length){ out.innerHTML=`<div class="card" style="margin-top:12px">No location data found. Try originals from your camera roll, or pick countries instead.</div>`; return; }
    land(trips); };
}
// Step 3: Lived and Trips are separate parts; both can be on. Shape maps to app.js scoring:
// lived -> one record {weeks:0, lived:months}; trips -> N records {weeks: totalWeeks/N} (stats() counts N trips, sums weeks).
const DEF = () => ({lvOn:false, lv:1, lu:'y', trOn:true, tn:1, tv:1, tu:'w'});
const sel2 = (cls, list, v) => `<select class="${cls}">${list.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${t}</option>`).join('')}</select>`;
function toRecords(c, p){ const r=[]; if(p.lvOn) r.push({country:c, weeks:0, lived:Math.max(1,Math.round(p.lu==='y'?p.lv*12:p.lv))});
  if(p.trOn){ const n=Math.max(1,Math.round(p.tn)), w=p.tu==='m'?p.tv*4.35:p.tv; for(let i=0;i<n;i++) r.push({country:c, weeks:+(w/n).toFixed(2)}); } return r; }
function s3(){ if(!PICK||!PICK.size) return go('2'); document.body.classList.remove('picking'); pickLayer();
  const l=[...PICK], scanned = Object.keys(PRE).length && PATH==='scan';
  openSheet(`${step(3)}<h2>Time in each country</h2><div class="sub">${scanned?'Trips filled in from your photos. Add where you lived.':'Rough is fine. A country can have both.'}</div>
   <div class="pkdet">${l.map(c=>{ const p={...DEF(),...(PRE[c]||{})}; return `<div class="card pkd onbt" data-c="${c}"><div class="row">${flagImg(c,26)}<b>${esc(cname(c))}</b>${PRE[c]&&PRE[c].scan?'<em class="onbtag">📷 from photos</em>':''}</div>
     <div class="onbpart${p.lvOn?' on':''}" data-k="lv"><label class="onbsw"><input type="checkbox" class="sw"${p.lvOn?' checked':''}><span>🏠 <b>Lived here</b></span></label>
       <div class="onbf"><span>for</span><input type="number" class="pkn lvn" min="1" value="${p.lv}" inputmode="numeric" aria-label="How long lived">${sel2('pku lvu',[['m','months'],['y','years']],p.lu)}</div></div>
     <div class="onbpart${p.trOn?' on':''}" data-k="tr"><label class="onbsw"><input type="checkbox" class="sw"${p.trOn?' checked':''}><span>✈️ <b>Trips</b></span></label>
       <div class="onbf"><input type="number" class="pkn trn" min="1" value="${p.tn}" inputmode="numeric" aria-label="Number of trips"><span>trips, total</span><input type="number" class="pkn trv" min="1" value="${p.tv}" inputmode="numeric" aria-label="Total time">${sel2('pku tru',[['w','weeks'],['m','months']],p.tu)}</div></div></div>`; }).join('')}</div>
   <div class="sub onbwarn" id="oWarn" hidden>Turn on Lived here or Trips for every country.</div>
   <button class="btn" id="oNext">Next: sites you've seen</button><button class="btn ghost" id="oBack">‹ Back</button>`, 'full pick');
  body.querySelectorAll('.onbpart .sw').forEach(cb=>cb.onchange=()=>cb.closest('.onbpart').classList.toggle('on',cb.checked));
  const keep=()=>{ let ok=true; body.querySelectorAll('.pkd').forEach(d=>{ const q=s=>d.querySelector(s), c=d.dataset.c;
    PRE[c]={scan:PRE[c]&&PRE[c].scan, lvOn:q('[data-k=lv] .sw').checked, lv:+q('.lvn').value||1, lu:q('.lvu').value, trOn:q('[data-k=tr] .sw').checked, tn:+q('.trn').value||1, tv:+q('.trv').value||1, tu:q('.tru').value};
    if(!PRE[c].lvOn&&!PRE[c].trOn) ok=false; }); return ok; };
  $('#oNext').onclick=()=>{ if(keep()) go('4'); else $('#oWarn').hidden=false; }; $('#oBack').onclick=()=>{ keep(); go(PATH==='scan'?'scan':'2'); };
}
// Step 4: every scored site group, same lists as the country page (placeCards + extraMenus in app.js).
function siteGroups(c){ const p=placesOf(c), names=[...new Set([].concat(p.city,p.site,p.nature))], al=Object.values(aliasOf(c)), whc=whcOf(c), NP=(window.NAT_PARKS||{})[c], g=[];
  const rest=ts=>names.filter(n=>!al.includes(n)&&!whc.includes(n)&&ts.includes(typeOf(c,n)));
  g.push(['City','🏙️ Cities',p.city.slice(),'place']);
  g.push(['UNESCO','🏛️ UNESCO World Heritage',unescoList(c),'place']);
  if(c==='USA'&&window.US_NP) g.push(['National park','🏞️ National parks (official list)',US_NP.slice(),'np']);
  else if(NP) g.push(['National park','🏞️ '+NP.label+' (official list)',NP.list.slice(),'np']);
  else if(natSitesOf(c).length) g.push(['Natural wonder','🌿 Natural sites (no national park list)',natSitesOf(c),'nat']);
  if(c!=='USA'&&!NP) g.push(['Natural wonder','⛰️ Natural wonders',rest(['National park','Natural wonder']),'place']);
  g.push(['Other','📍 Other landmarks',rest(['Other']),'place']);
  return g.filter(x=>x[2].length); }
function s4(){ if(!PICK||!PICK.size) return go('2'); const l=[...PICK];
  const key=(k,n)=>k+'|'+n, has=(c,k,n)=>(TICK[c]||new Set()).has(key(k,n));
  const chips=(c,k,list,col)=>list.map(n=>`<button type="button" class="pcard${has(c,k,n)?' on':''}" data-k="${k}" data-p="${esc(n)}" style="--c:${col};--l:${mix(col,.85)}"><span class="pchk">✓</span><span class="pnm">${esc(n)}</span></button>`).join('');
  openSheet(`${step(4,1)}<h2>Sites you've seen</h2><div class="sub">Everything that counts toward a country's score. Search, or select a whole group.</div>
   <div class="onbsites">${l.map((c,i)=>{ const g=siteGroups(c), tot=g.reduce((a,x)=>a+x[2].length,0); return `<details class="pgrp onbc" data-c="${c}"${i===0?' open':''}><summary><span class="gl">${flagImg(c,22)} ${esc(cname(c))}</span><span class="gc">0/${tot}</span></summary>
     <div class="onbin"><div class="pksearch onbq">${ico('globe',16,2.2)}<input type="search" class="oq" placeholder="Search ${tot} sites in ${esc(cname(c))}…" autocomplete="off"></div>
     ${g.map(([t,lbl,list,k])=>`<div class="onbg" data-k="${k}"><div class="onbgh"><h3 class="lbl">${lbl} <em class="cnt">${list.length}</em></h3><button type="button" class="chip oall">Select all</button></div><div class="pchips">${chips(c,k,list,TYPES[t].c)}</div></div>`).join('')}
     <div class="sub onbnone" hidden>No sites match.</div></div></details>`; }).join('')}</div>
   <button class="btn" id="oDone">Finish</button><button class="btn ghost" id="oSkip4">Skip for now</button><button class="btn ghost" id="oBack">‹ Back</button>`, 'full pick');
  const sync=d=>{ const c=d.dataset.c, all=d.querySelectorAll('.pcard'), on=[...all].filter(x=>x.classList.contains('on')).length; d.querySelector('summary .gc').textContent=on+'/'+all.length;
    d.querySelectorAll('.onbg').forEach(g=>{ const v=[...g.querySelectorAll('.pcard')].filter(x=>!x.hidden); g.querySelector('.oall').textContent=v.length&&v.every(x=>x.classList.contains('on'))?'Clear':'Select all'; }); };
  const set=(d,b,on)=>{ const c=d.dataset.c, s=TICK[c]=TICK[c]||new Set(), k=key(b.dataset.k,b.dataset.p); on?s.add(k):s.delete(k); b.classList.toggle('on',on); };
  body.querySelectorAll('.onbc').forEach(d=>{
    d.querySelectorAll('.pcard').forEach(b=>b.onclick=()=>{ set(d,b,!b.classList.contains('on')); sync(d); });
    d.querySelectorAll('.oall').forEach(a=>a.onclick=()=>{ const v=[...a.closest('.onbg').querySelectorAll('.pcard')].filter(x=>!x.hidden), on=!v.every(x=>x.classList.contains('on')); v.forEach(b=>set(d,b,on)); sync(d); });
    d.querySelector('.oq').oninput=e=>{ const q=anorm(e.target.value); let any=0; d.querySelectorAll('.onbg').forEach(g=>{ let n=0; g.querySelectorAll('.pcard').forEach(b=>{ b.hidden=!!q&&!anorm(b.dataset.p).includes(q); if(!b.hidden) n++; }); g.hidden=!n; any+=n; }); d.querySelector('.onbnone').hidden=!!any; sync(d); };
    sync(d); });
  const fin=()=>{ // what the real save would write: trips[] (places on the first record) + S.extra np/nat lists
    const recs=[], extra={}; l.forEach(c=>{ const r=toRecords(c,{...DEF(),...(PRE[c]||{})}), s=[...(TICK[c]||[])]; r[0].places=s.filter(x=>x.startsWith('place|')).map(x=>x.slice(6));
      ['np','nat'].forEach(k=>{ const v=s.filter(x=>x.startsWith(k+'|')).map(x=>x.slice(k.length+1)); if(v.length) extra[c+'|'+k]=v; }); recs.push(...r); });
    window.__onbSave={trips:recs, extra}; console.log('[mockup] would save', window.__onbSave);
    const n=Object.values(TICK).reduce((a,s)=>a+s.size,0), lv=recs.filter(r=>r.lived).length; endPick(); location.hash='#/';
    toast(`Mockup: ${l.length} countries, ${recs.length-lv} trips${lv?`, ${lv} lived`:''}${n?`, ${n} sites`:''}. Nothing was written.`); };
  $('#oDone').onclick=fin; $('#oSkip4').onclick=fin; $('#oBack').onclick=()=>go('3');
}
const R = {'1':s1,'2':s2,'scan':sScan,'3':s3,'4':s4};
const orig = route;
route = function(){ const h=location.hash.replace(/^#\/?/,'').split('/'); if(h[0]==='onb'){ (R[h[1]]||s1)(); return; } if(h[0]==='start') { location.replace('#/onb/1'); return; } return orig.apply(this,arguments); };
window.__onb = { pickToggle, get PICK(){ return PICK; } }; // init in app.js calls route() once the map data is in
})();
