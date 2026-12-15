(function(){
const CFG = window.SCORE_CONFIG, ME = 'jeff', KEY = 'passport.v2';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A2FIX = {FRA:'FR',NOR:'NO',KOS:'XK',CYN:'CY',SOL:'SO'};

// ---------- state ----------
function seed(){
  return { users: SEED_USERS, trips: SEED_TRIPS.map((t,i)=>({id:'s'+i,user:t[0],country:t[1],start:t[2],weeks:t[3],places:t[4]})) };
}
let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
if(!S || !S.users) S = seed();
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
save();
const user = id => S.users.find(u=>u.id===id);

// ---------- countries ----------
let FEATURES = [], BYCODE = {};
const codeOf = f => f.properties.ADM0_A3;
const placesOf = code => PLACES[code] || genericPlaces(code);
const placeList = code => { const p = placesOf(code); return [].concat(p.city,p.site,p.nature); };
const flag = code => { const f = BYCODE[code]; let a2 = A2FIX[code] || (f && f.properties.ISO_A2); if(!a2 || a2.length!==2) return '🏳️'; return String.fromCodePoint(...[...a2.toUpperCase()].map(c=>127397+c.charCodeAt(0))); };
const cname = code => BYCODE[code] ? BYCODE[code].properties.NAME : code;

// ---------- scoring ----------
const rw = (list, seen) => { let n=0, d=0; list.forEach((x,i)=>{ d+=1/(i+1); if(seen.has(x)) n+=1/(i+1); }); return d?n/d*100:0; };
function stats(uid, code){
  const ts = S.trips.filter(t=>t.user===uid && t.country===code);
  if(!ts.length) return null;
  const p = placesOf(code), size = p.size||'medium', iconic = p.iconic||[], all = new Set();
  ts.forEach(t=>(t.places||[]).forEach(x=>all.add(x)));
  const cityList = p.city.filter(c=>!iconic.includes(c)).slice(0, CFG.cityCap[size]);
  const inList = x => p.city.includes(x)||p.site.includes(x)||p.nature.includes(x);
  const seenCity = p.city.filter(x=>all.has(x)), seenSite = p.site.filter(x=>all.has(x)), seenNat = p.nature.filter(x=>all.has(x));
  const cityExtras = seenCity.filter(x=>!cityList.includes(x)&&!iconic.includes(x)).length, offList = [...all].filter(x=>!inList(x));
  const iconicSeen = iconic.filter(x=>all.has(x));
  const cities = Math.min(100, rw(cityList, all) + iconicSeen.length*CFG.iconicBonus[size] + cityExtras*CFG.extraCredit);
  // sites + natural wonders, each ranked within its own list
  let n=0,d=0; [p.site,p.nature].forEach(l=>l.forEach((x,i)=>{ d+=1/(i+1); if(all.has(x)) n+=1/(i+1); }));
  const sites = Math.min(100, (d?n/d*100:0) + offList.length*CFG.extraCredit);
  const weeks = ts.reduce((a,t)=>a+(+t.weeks||0),0);
  const depth = 100*(1-Math.exp(-weeks*7/CFG.depthK[size])), freq = 100*(1-Math.exp(-ts.length/CFG.freqM));
  const u = user(uid), born = u && u.born===code ? CFG.bornHere : 0, w = CFG.weights;
  const parts = {cities:cities*w.cities, sites:sites*w.sites, depth:depth*w.depth, freq:freq*w.freq, born};
  return { uid, trips: ts.length, weeks, seenCity, seenSite, seenNat, offList, iconicSeen, cityCount:cityList.length+iconic.length,
    siteCount:p.site.length+p.nature.length, seen:[...all], parts,
    score: Math.min(100, parts.cities+parts.sites+parts.depth+parts.freq+born) };
}
function board(code){ return S.users.map(u=>stats(u.id,code)).filter(Boolean).sort((a,b)=>b.score-a.score); }
function allCountries(){ return [...new Set(S.trips.map(t=>t.country))]; }
function summary(){
  const leads = {}; S.users.forEach(u=>leads[u.id]=[]);
  const contested = [], status = {};
  allCountries().forEach(c=>{
    const b = board(c); if(!b.length) return;
    leads[b[0].uid].push(c);
    const mine = b.find(x=>x.uid===ME);
    // contested = 2+ travelers have been there; a sole visitor owns it
    status[c] = b.length>1 ? 'contested' : b[0].uid===ME ? 'mine' : 'other';
    if(status[c]==='contested') contested.push(c);
  });
  return { leads, contested, status };
}
const pct = x => x.toFixed(2)+'%';

// ---------- globe ----------
let G, SUM;
const hexA = (h,a) => h + Math.round(a*255).toString(16).padStart(2,'0');
function capColor(f){
  const c = codeOf(f), st = SUM.status[c];
  if(st==='mine') return hexA(user(ME).color, .85);
  if(st==='contested') return 'rgba(232,184,77,.85)';
  if(st==='other'){ const b = board(c); return hexA(user(b[0].uid).color, .35); }
  return 'rgba(255,255,255,0.02)';
}
function initGlobe(){
  const el = $('#globe');
  G = Globe()(el)
    .globeImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
    .bumpImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png')
    .backgroundImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png')
    .showAtmosphere(true).atmosphereColor('#6fb6ff').atmosphereAltitude(0.2)
    .polygonsData(FEATURES)
    .polygonAltitude(f => SUM.status[codeOf(f)]==='mine' ? 0.018 : SUM.status[codeOf(f)] ? 0.01 : 0.004)
    .polygonCapColor(capColor)
    .polygonSideColor(() => 'rgba(0,0,0,0.25)')
    .polygonStrokeColor(() => 'rgba(255,255,255,0.25)')
    .polygonLabel(f => { const c=codeOf(f), b=board(c); return `<div style="background:#111214e6;padding:6px 10px;border-radius:8px;font:12px Nunito"><b>${flag(c)} ${esc(f.properties.NAME)}</b>${b.length?`<br>${esc(user(b[0].uid).name)} leads · ${pct(b[0].score)}`:'<br>Unclaimed'}</div>`; })
    .onPolygonClick(f => location.hash = '#/country/'+codeOf(f))
    .onPolygonHover(h => G.polygonAltitude(f => f===h ? 0.04 : (SUM.status[codeOf(f)]==='mine' ? 0.018 : SUM.status[codeOf(f)] ? 0.01 : 0.004)))
    .polygonsTransitionDuration(250);
  G.controls().autoRotate = true; G.controls().autoRotateSpeed = 0.35;
  el.addEventListener('pointerdown', ()=> G.controls().autoRotate = false);
  G.pointOfView({lat:30,lng:-40,altitude: innerWidth<600 ? 2.9 : 2.2});
  const rs = () => { G.width(innerWidth); G.height(innerHeight - 64); };
  addEventListener('resize', rs); rs();
}
function centroid(code){
  const f = BYCODE[code]; if(!f) return null;
  let polys = f.geometry.type==='Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  let best = polys.reduce((a,p)=>p[0].length>a[0].length?p:a);
  let x=0,y=0; best[0].forEach(([lng,lat])=>{x+=lng;y+=lat;}); return {lng:x/best[0].length, lat:y/best[0].length};
}
function refresh(){
  SUM = summary();
  if(G) G.polygonCapColor(capColor).polygonAltitude(G.polygonAltitude());
  $('#wonCount').textContent = SUM.leads[ME].length;
  $('#contCount').textContent = SUM.contested.length;
  $('#flags').innerHTML = SUM.leads[ME].slice(0,12).map(c=>`<span title="${esc(cname(c))}">${flag(c)}</span>`).join('');
  $('#legend').innerHTML = S.users.map(u=>`<div><i style="background:${u.color};box-shadow:0 0 8px ${u.color}"></i>${esc(u.name)}</div>`).join('') + `<div><i style="background:var(--gold)"></i>Contested</div>`;
}

// ---------- point in polygon (photo scan) ----------
function inRing(pt, ring){ let c=false; for(let i=0,j=ring.length-1;i<ring.length;j=i++){ const [xi,yi]=ring[i],[xj,yj]=ring[j]; if(((yi>pt[1])!==(yj>pt[1])) && pt[0] < (xj-xi)*(pt[1]-yi)/(yj-yi)+xi) c=!c; } return c; }
function countryAt(lat,lng){
  for(const f of FEATURES){ const g=f.geometry, polys = g.type==='Polygon'?[g.coordinates]:g.coordinates;
    for(const p of polys){ if(inRing([lng,lat],p[0]) && !p.slice(1).some(h=>inRing([lng,lat],h))) return codeOf(f); } }
  return null;
}

// ---------- sheet / routing ----------
const sheet = $('#sheet'), body = $('#sheetBody');
function openSheet(html, mode){ body.innerHTML = html; sheet.className = 'sheet '+mode; sheet.scrollTop = 0; }
function closeSheet(){ sheet.className = 'sheet hidden'; }
$('#sheetClose').onclick = () => location.hash = '#/';
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.remove('hidden'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.add('hidden'),2200); }

function route(){
  const h = location.hash.replace(/^#\/?/,'').split('/');
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on', a.dataset.r === (h[0]||'home') ));
  closeMenu();
  if(h[0]==='country' && h[1]) return showCountry(h[1]);
  if(h[0]==='leaderboard') return showLeaderboard();
  if(h[0]==='add') return showAdd(h[1]);
  if(h[0]==='profile') return showProfile(h[1]||ME);
  closeSheet();
}

function breakdownCard(s, rank, leaderScore){
  const u = user(s.uid), lead = rank===0;
  return `<div class="card" style="border-color:${lead?u.color:'var(--line)'}">
    <div class="row"><div class="av" style="background:${u.color}">${esc(u.name[0])}</div>
      <div><b>${esc(u.name)}${s.uid===ME?' (you)':''}</b>${lead?` <span class="crown" style="background:${u.color}">👑 Leads</span>`:`<div class="sub">${pct(leaderScore-s.score)} behind</div>`}</div>
      <div class="score">${pct(s.score)}</div></div>
    <div class="bar"><b style="width:${s.score}%;background:${u.color}"></b></div>
    <div class="bd"><span>Cities ${s.seenCity.length}/${s.cityCount} (50%)</span><span>${s.parts.cities.toFixed(2)}</span>
      <span>Sites + nature ${s.seenSite.length+s.seenNat.length}/${s.siteCount} (30%)</span><span>${s.parts.sites.toFixed(2)}</span>
      <span>Depth ${Math.round(s.weeks*7)} days (10%)</span><span>${s.parts.depth.toFixed(2)}</span>
      <span>Frequency ${s.trips} trips (10%)</span><span>${s.parts.freq.toFixed(2)}</span>${s.parts.born?`<span>Born here</span><span>+${s.parts.born.toFixed(2)}</span>`:''}</div>
    <div class="places">${s.seen.length?[['🏙 City',s.seenCity],['🏛 Site',s.seenSite],['🌲 Natural wonder',s.seenNat],['➕ Extra',s.offList]].filter(x=>x[1].length).map(([l,v])=>`<b>${l}</b> ${esc(v.join(' · '))}`).join('<br>'):'No listed places yet'}</div></div>`;
}
function showCountry(code){
  const b = board(code), p = placesOf(code), mine = b.find(x=>x.uid===ME);
  const c = centroid(code); if(c && G){ G.controls().autoRotate=false; G.pointOfView({...c, altitude: innerWidth<600?2.2:1.7}, 900); }
  let html = `<h2>${flag(code)} ${esc(cname(code))}</h2>`;
  if(!b.length) html += `<div class="sub">Nobody has claimed this one yet.</div>`;
  else {
    const L = user(b[0].uid);
    html += `<div class="sub">${b[0].uid===ME?'You lead':esc(L.name)+' leads'} · ${b.length} ${b.length===1?'traveler':'travelers'} ${b.length>1?'· <span style="color:var(--gold)">contested</span>':''}</div><h3>Head to head</h3>`;
    html += b.map((s,i)=>breakdownCard(s,i,b[0].score)).join('');
  }
  html += `<h3>What counts here</h3><div class="places">Cities: ${esc(p.city.join(', '))}${p.iconic?'<br>Iconic: '+esc(p.iconic.join(', ')):''}<br>Sites: ${esc(p.site.join(', '))}<br>Natural wonders: ${esc(p.nature.join(', '))}</div>
    <button class="btn" onclick="location.hash='#/add/${code}'">＋ Log a trip to ${esc(cname(code))}</button>`;
  openSheet(html, 'half');
}
function showLeaderboard(){
  const rows = S.users.map(u=>({u, n:SUM.leads[u.id].length, visited:allCountries().filter(c=>stats(u.id,c)).length})).sort((a,b)=>b.n-a.n||b.visited-a.visited);
  let html = `<h2>Leaderboard</h2><div class="sub">Ranked by countries led. Highest score in a country leads it.</div><h3>Friends league</h3><div class="lb">`;
  html += rows.map((r,i)=>`<div class="card" style="cursor:pointer" onclick="location.hash='#/profile/${r.u.id}'"><div class="row"><div class="rank">${i+1}</div><div class="av" style="background:${r.u.color}">${esc(r.u.name[0])}</div><div><b>${esc(r.u.name)}${r.u.id===ME?' (you)':''}</b><div class="sub">${r.visited} visited · ${SUM.leads[r.u.id].slice(0,8).map(flag).join(' ')}</div></div><div class="score">${r.n}</div></div></div>`).join('');
  html += `</div><h3>Closest races</h3><div class="clist">`;
  const races = allCountries().map(c=>({c,b:board(c)})).filter(x=>x.b.length>1).sort((a,b)=>(a.b[0].score-a.b[1].score)-(b.b[0].score-b.b[1].score)).slice(0,6);
  html += races.map(({c,b})=>`<div class="card" onclick="location.hash='#/country/${c}'"><div class="row"><span style="font-size:22px">${flag(c)}</span><div><b>${esc(cname(c))}</b><div class="sub">${esc(user(b[0].uid).name)} ${pct(b[0].score)} vs ${esc(user(b[1].uid).name)} ${pct(b[1].score)}</div></div><div class="score" style="font-size:14px;color:var(--gold)">+${(b[0].score-b[1].score).toFixed(2)}</div></div></div>`).join('');
  openSheet(html+'</div>', 'full');
}
function showProfile(uid){
  const u = user(uid) || user(ME), cs = allCountries().filter(c=>stats(u.id,c)).map(c=>({c,s:stats(u.id,c),b:board(c)})).sort((a,b)=>b.s.score-a.s.score);
  const weeks = cs.reduce((a,x)=>a+x.s.weeks,0);
  let html = `<div class="row"><div class="av" style="background:${u.color};width:52px;height:52px;font-size:22px">${esc(u.name[0])}</div><div><h2 style="margin:0">${esc(u.name)}</h2><div class="sub">${u.id===ME?'Your passport':'Friend'}</div></div></div>
   <div class="stat"><div><b>${SUM.leads[u.id].length}</b><small>Led</small></div><div><b>${cs.length}</b><small>Visited</small></div><div><b>${Math.round(weeks)}</b><small>Weeks away</small></div></div>`;
  if(u.id===ME) html += `<label>Your color</label><input type="color" id="myColor" value="${u.color}" style="height:44px;padding:4px">`;
  html += `<h3>Countries</h3><div class="clist">` + cs.map(({c,s,b})=>{ const lead=b[0].uid===u.id; return `<div class="card" onclick="location.hash='#/country/${c}'"><div class="row"><span style="font-size:22px">${flag(c)}</span><div><b>${esc(cname(c))}</b><div class="sub">${s.trips} trips · ${+s.weeks.toFixed(1)} wk · ${lead?'<span style="color:'+u.color+'">leading</span>':'#'+(b.findIndex(x=>x.uid===u.id)+1)+' of '+b.length}</div></div><div class="score" style="font-size:16px">${pct(s.score)}</div></div></div>`; }).join('') + `</div>`;
  if(u.id===ME){
    const mineTrips = S.trips.filter(t=>t.user===ME).sort((a,b)=>b.start.localeCompare(a.start));
    html += `<h3>Your trips</h3>` + mineTrips.map(t=>`<div class="card"><div class="row"><span>${flag(t.country)}</span><div><b>${esc(cname(t.country))}</b><div class="sub">${esc(t.start)} · ${t.weeks} wk · ${(t.places||[]).length} places</div></div><button class="chip" style="margin-left:auto" data-del="${t.id}">Delete</button></div></div>`).join('');
    html += `<button class="btn ghost" id="resetBtn">Reset demo data</button>`;
  }
  openSheet(html,'full');
  const mc = $('#myColor'); if(mc) mc.oninput = e => { user(ME).color = e.target.value; document.documentElement.style.setProperty('--jeff', e.target.value); save(); refresh(); };
  body.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ S.trips = S.trips.filter(t=>t.id!==b.dataset.del); save(); refresh(); showProfile(ME); toast('Trip deleted'); });
  const rb = $('#resetBtn'); if(rb) rb.onclick = () => { if(confirm('Reset all trips to the demo data?')){ S = seed(); save(); refresh(); showProfile(ME); toast('Demo data restored'); } };
}

// ---------- add trip ----------
let addMode = 'manual';
function countryOptions(sel){
  return FEATURES.map(f=>[codeOf(f),f.properties.NAME]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>`<option value="${c}" ${c===sel?'selected':''}>${esc(n)}</option>`).join('');
}
function showAdd(pre){
  const html = `<h2>Add a trip</h2><div class="sub">Log it by hand, or let your photos fill it in.</div>
   <div class="seg"><button data-m="manual" class="${addMode==='manual'?'on':''}">Manual</button><button data-m="scan" class="${addMode==='scan'?'on':''}">Scan photos</button></div>
   <div id="addBody"></div>`;
  openSheet(html,'full');
  body.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{ addMode=b.dataset.m; showAdd(pre); });
  addMode==='manual' ? manualForm(pre) : scanForm();
}
function manualForm(pre, prefill){
  const code = pre || (prefill&&prefill.country) || 'ITA';
  const box = $('#addBody');
  box.innerHTML = `<label>Who</label><select id="fUser">${S.users.map(u=>`<option value="${u.id}">${esc(u.name)}${u.id===ME?' (you)':''}</option>`).join('')}</select>
   <label>Country</label><select id="fCountry">${countryOptions(code)}</select>
   <div class="two"><div><label>Start date</label><input type="date" id="fStart" value="${(prefill&&prefill.start)||new Date().toISOString().slice(0,10)}"></div>
   <div><label>Length (weeks)</label><input type="number" id="fWeeks" min="0.1" step="0.5" value="${(prefill&&prefill.weeks)||1}"></div></div>
   <label>Places visited</label><div id="fPlaces" class="chips"></div>
   <button class="btn" id="fSave">Save trip</button><div id="fPreview" class="sub" style="margin-top:10px;text-align:center"></div>`;
  const draw = () => {
    const c = $('#fCountry').value, p = placesOf(c);
    $('#fPlaces').innerHTML = [['city','City'],['site','Site'],['nature','Natural wonder']].flatMap(([k,l])=>p[k].map(n=>`<button class="chip" data-p="${esc(n)}" title="${l}">${k==='site'?'🏛 ':k==='nature'?'🌲 ':'🏙 '}${esc(n)}</button>`)).join('');
    $('#fPlaces').querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>ch.classList.toggle('on'));
    if(!PLACES[c]) $('#fPlaces').insertAdjacentHTML('beforeend','<div class="sub" style="width:100%">Placeholder list for this country (real lists coming).</div>');
  };
  $('#fCountry').onchange = draw; draw();
  $('#fSave').onclick = () => {
    const t = {id:'t'+Date.now(), user:$('#fUser').value, country:$('#fCountry').value, start:$('#fStart').value, weeks: Math.max(0.1, +$('#fWeeks').value||1),
      places:[...$('#fPlaces').querySelectorAll('.chip.on')].map(c=>c.dataset.p)};
    const before = board(t.country)[0];
    S.trips.push(t); save(); refresh();
    const after = board(t.country)[0];
    toast(after.uid===t.user && (!before || before.uid!==t.user) ? `👑 ${user(t.user).name} now leads ${cname(t.country)}!` : 'Trip saved');
    location.hash = '#/country/'+t.country;
  };
}
function scanForm(){
  const box = $('#addBody');
  box.innerHTML = `<label class="scanbox" for="fFiles"><div style="font-size:30px">📷</div><b>Choose photos from a trip</b><div class="sub" style="margin-top:4px">Only GPS + date are read, on this device. Photos are never uploaded.</div></label>
   <input type="file" id="fFiles" accept="image/*" multiple class="hidden"><div id="scanOut"></div>`;
  $('#fFiles').onchange = async e => {
    const files = [...e.target.files], out = $('#scanOut'); out.innerHTML = `<div class="sub" style="margin-top:12px">Reading ${files.length} photos…</div>`;
    const pts = []; let noGps = 0;
    for(const f of files){
      try{ const d = await exifr.parse(f, {gps:true, pick:['DateTimeOriginal','CreateDate','latitude','longitude','GPSLatitude','GPSLongitude','GPSLatitudeRef','GPSLongitudeRef']});
        if(d && d.latitude!=null){ const c = countryAt(d.latitude,d.longitude); const dt = d.DateTimeOriginal||d.CreateDate||new Date(f.lastModified); if(c) pts.push({c, t:new Date(dt)}); else noGps++; } else noGps++;
      }catch(err){ noGps++; }
    }
    // group into trips: same country, gaps under 7 days
    pts.sort((a,b)=>a.t-b.t); const trips=[];
    pts.forEach(p=>{ const last=trips[trips.length-1]; if(last && last.c===p.c && (p.t-last.end)<7*864e5){ last.end=p.t; last.n++; } else trips.push({c:p.c,start:p.t,end:p.t,n:1}); });
    if(!trips.length){ out.innerHTML = `<div class="card" style="margin-top:12px">No location data found in ${files.length} photo(s). Many apps strip GPS when sharing; try originals from your camera roll, or add the trip manually.</div>`; return; }
    out.innerHTML = `<h3>Found ${trips.length} trip${trips.length>1?'s':''}</h3>` + trips.map((t,i)=>{ const wk=Math.max(0.1,((t.end-t.start)/864e5+1)/7); return `<div class="card"><div class="row"><input type="checkbox" checked data-i="${i}" style="width:20px;height:20px"><span style="font-size:22px">${flag(t.c)}</span><div><b>${esc(cname(t.c))}</b><div class="sub">${t.start.toISOString().slice(0,10)} · ${wk.toFixed(1)} wk · ${t.n} photos</div></div></div></div>`; }).join('')
      + (noGps?`<div class="sub">${noGps} photo(s) had no usable location.</div>`:'') + `<button class="btn" id="scanSave">Add selected trips</button><div class="sub" style="margin-top:8px">Tip: open a trip afterwards to tick the places you saw.</div>`;
    $('#scanSave').onclick = () => {
      let n=0; out.querySelectorAll('input[type=checkbox]:checked').forEach(cb=>{ const t=trips[+cb.dataset.i];
        S.trips.push({id:'p'+Date.now()+cb.dataset.i,user:ME,country:t.c,start:t.start.toISOString().slice(0,10),weeks:+Math.max(0.1,((t.end-t.start)/864e5+1)/7).toFixed(1),places:[]}); n++; });
      save(); refresh(); toast(`${n} trip${n!==1?'s':''} added`); location.hash = '#/profile';
    };
  };
}

// ---------- menu ----------
let menuTab='games';
function openMenu(){ $('#menu').classList.remove('hidden'); $('#menuBg').classList.remove('hidden'); drawMenu(); }
function closeMenu(){ $('#menu').classList.add('hidden'); $('#menuBg').classList.add('hidden'); }
function drawMenu(){
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on', b.dataset.t===menuTab));
  const mb = $('#menuBody');
  if(menuTab==='games'){
    mb.innerHTML = `<div class="card" style="border-color:var(--jeff);background:rgba(224,85,79,.12)"><div class="row"><span>👥</span><div><b>Friends league</b><div class="sub">vs ${S.users.filter(u=>u.id!==ME).map(u=>esc(u.name)).join(', ')} · Currently viewing</div></div></div></div>
     <div class="card" style="opacity:.6"><div class="row"><span>🌍</span><div><b>New game</b><div class="sub">Coming soon</div></div></div></div>
     <h3>Go to</h3><a class="card row" style="text-decoration:none;color:inherit" href="#/leaderboard">🏆 Leaderboard</a><a class="card row" style="text-decoration:none;color:inherit" href="#/add">＋ Add trip</a><a class="card row" style="text-decoration:none;color:inherit" href="#/profile">👤 Profile</a>`;
  } else {
    const cs = allCountries().map(c=>({c,b:board(c)})).sort((a,b)=>cname(a.c).localeCompare(cname(b.c)));
    mb.innerHTML = `<div class="sub" style="margin-bottom:10px">${cs.length} countries in play</div><div class="clist">` + cs.map(({c,b})=>`<a class="card row" style="text-decoration:none;color:inherit" href="#/country/${c}"><span style="font-size:20px">${flag(c)}</span><div><b>${esc(cname(c))}</b><div class="sub">${esc(user(b[0].uid).name)} · ${pct(b[0].score)}</div></div><span class="dot" style="margin-left:auto;background:${SUM.status[c]==='contested'?'var(--gold)':user(b[0].uid).color}"></span></a>`).join('')+'</div>';
  }
}
$('#menuBtn').onclick = openMenu; $('#menuClose').onclick = closeMenu; $('#menuBg').onclick = closeMenu;
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{ menuTab=b.dataset.t; drawMenu(); });

// ---------- boot ----------
document.documentElement.style.setProperty('--jeff', user(ME).color);
fetch('https://cdn.jsdelivr.net/gh/vasturiano/globe.gl@master/example/datasets/ne_110m_admin_0_countries.geojson').then(r=>r.json()).then(d=>{
  FEATURES = d.features.filter(f=>f.properties.ADM0_A3!=='ATA'); FEATURES.forEach(f=>BYCODE[codeOf(f)]=f);
  refresh(); initGlobe();
  setTimeout(()=>$('#loading').classList.add('hidden'), 600);
  addEventListener('hashchange', route); route();
}).catch(e=>{ $('#loading').innerHTML = '<div>Could not load map data. Check your connection.</div>'; });
window.__passport = { stats, board, summary };
})();
