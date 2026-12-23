/* Social: friend invites, For you recommendations, friends' rankings per place. Friend ratings are fictional demo data. Hooks into the app shell via window.MK. */
(function(){
const M=()=>window.MK, $=s=>document.querySelector(s);
const RT={love:['❤️','Loved',4],rec:['👍','Liked',3],neutral:['🆗','Okay',2],no:['👎','Not for me',1]};
const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296;};
const WHC=()=>{ if(!WHC.s) WHC.s=new Set((window.WHC||[]).map(r=>r[0])); return WHC.s; };
function typeOf(c,n){ const P=(window.PLACES||{})[c]||{}; if((P.city||[]).includes(n)||(P.iconic||[]).includes(n)) return 'city'; if(WHC().has(n)||(P.site||[]).includes(n)) return 'site'; return 'nature'; }
const TL={country:'Country',city:'City',site:'UNESCO site',nature:'Nature'}, TI={country:'🌍',city:'🏙️',site:'🏛️',nature:'🌲'};
// fictional swipe ratings derived from each friend's real demo trips
function ratingsOf(uid){ const m=M(), out=[], seen=new Set();
  m.S.trips.filter(t=>t.user===uid).forEach(t=>{ if(!seen.has(t.country)){ seen.add(t.country); out.push({c:t.country,n:null,t:'country'}); }
    (t.places||[]).forEach(n=>{ const k=t.country+'|'+n; if(seen.has(k)) return; seen.add(k); out.push({c:t.country,n,t:typeOf(t.country,n)}); }); });
  out.forEach(x=>{ let r=hsh(uid+(x.n||x.c)); if(uid===M().ME&&x.t==='nature') r=.55+r*.45; x.v=r<.38?'love':r<.72?'rec':r<.9?'neutral':'no'; x.sc=RT[x.v][2]+hsh(x.c+(x.n||'')+uid); });
  ['country','city','site','nature'].forEach(t=>{ const l=out.filter(x=>x.t===t).sort((a,b)=>b.sc-a.sc); l.forEach((x,i)=>{ x.rank=i+1; x.of=l.length; }); });
  if(uid===M().ME&&window.AtlasRate) out.forEach(x=>{ const v=x.n&&AtlasRate.get(x.c,x.n); if(v&&RT[v]){ x.v=v; x.sc=RT[v][2]+hsh(x.c+x.n+uid); } });
  ['country','city','site','nature'].forEach(t=>{ const l=out.filter(x=>x.t===t).sort((a,b)=>b.sc-a.sc); l.forEach((x,i)=>{ x.rank=i+1; x.of=l.length; }); });
  return out; }
const RC={}; const ratingsC=uid=>uid===M().ME?ratingsOf(uid):(RC[uid]||(RC[uid]=ratingsOf(uid)));
const friends=()=>M().S.users.filter(u=>u.id!==M().ME);
const nm=x=>x.n||M().cname(x.c);
const ofLbl=(x)=>`#${x.rank} of ${x.of} ${x.t==='country'?'countries':x.t==='city'?'cities':x.t==='site'?'UNESCO sites':'nature spots'}`;
const av=(u,sz)=>`<span class="av" style="background:${M().avBg(u)}${sz?`;width:${sz}px;height:${sz}px`:''}">${M().avIn(u)}</span>`;
const stack=us=>`<span class="mkstack">${us.slice(0,4).map(u=>av(u)).join('')}</span>`;
const grpPill=()=>{ const m=M(); return `<button type="button" class="gpill"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.6"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.6c3 0 6 1.9 6 5.4"/></svg><span>${m.esc(m.curG().name)}</span><svg class="gcar" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>`; };
const art=(x,big)=>{ const m=M(), src=x.n?m.art(x.c,x.n):(m.banner(x.c)||''); return `<span class="mkart mkbadge${big?' big':''}">${src?`<img class="mkbimg${x.n?"":" mkban"}" src="${src}" alt="">`:m.circFlag(x.c)}<i class="mkfl">${m.circFlag(x.c)}</i></span>`; };
const atlasTog=fy=>`<div class="mktog"><a${fy?'':' class="on"'} href="#/passport">Explored</a><a${fy?' class="on"':''} href="#/foryou">For you</a></div>`;
const subl=x=>{ const m=M(); return x.t==='country'?'<span class="mkcn">Country</span>':`<span class="mkcn">${m.esc(m.cname(x.c))}</span> · ${TL[x.t]}`; };
const MATCHTIP='Match is the average of how friends in this group rated this place, with each friend weighted by how similarly they rated places you have both visited. Friends whose taste matches yours count more.';
const placeHref=x=>`#/place/${x.c}${x.n?'/'+encodeURIComponent(x.n):''}`;

// ---------- 1) invites ----------
const LINK='atlas.app/j/explorers-7Q4K';
function inviteCard(){ const m=M(), me=m.user(M().ME), gm=m.gMembers(m.curG()), GC=m.allCountries().filter(c=>m.counted(c)&&gm.some(u=>m.stats(u.id,c))), n=GC.length;
  return `<div class="mkinv" style="--uc:${me.color}"><div class="mkinvtop"><div class="logo sm" role="img" aria-label="Atlas"><span aria-hidden="true">Atl<svg class="la"><use href="#lgA"/></svg>s</span></div><span class="mkinvtag">Invite</span></div>
   <div class="row" style="gap:12px;margin-top:14px">${av(me,54)}<div><b class="mkinvh">${m.esc(me.name)} invited you to<br>${m.esc(m.curG().name)}</b><div class="sub">${gm.length} explorer${gm.length===1?'':'s'} · ${n} countr${n===1?'y':'ies'} explored</div></div></div>
   <div class="mkinvflags">${GC.slice(0,9).map(c=>m.circFlag(c)).join('')}${GC.length>9?`<span class="mkmore">+${GC.length-9}</span>`:''}</div>
   <div class="mkinvcta">Join the group</div></div>`; }
function showInvite(native){ const m=M();
  m.openSheet(`<h2>Invite friends</h2><div class="sub">Anyone with the link joins <b>${m.esc(m.curG().name)}</b>. Groups hold up to 12.</div>
   <h3 class="lbgh lbtop">${grpPill()}<span class="mkseats">${m.gMembers(m.curG()).length}/12 seats</span></h3>
   <label class="mklbl">Preview</label>${inviteCard()}
   <label class="mklbl">Invite link</label><div class="mklink"><span>${LINK}</span><button class="sharesm mkcopy" id="mkCopy">${m.ico('copy',14,2.4)||''}Copy link</button></div>
   <button class="btn" id="mkShare"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>Share invite</button>
   <div class="mkvia">${[['💬','Messages','sms'],['🟢','WhatsApp','wa'],['✉️','Email','mail'],['▦','QR code','qr']].map(([i,l,k])=>`<button type="button" data-via="${k}"><span>${i}</span><small>${l}</small></button>`).join('')}</div>
   <h3>Pending invites</h3><div class="card"><div class="row"><span class="av" style="background:#cfc6b8">N</span><div style="flex:1"><b>Noor</b><div class="sub">Opened the link 2h ago</div></div><span class="chip">Remind</span></div></div>`,'full');
  const URL='https://'+LINK, TXT=m.user(M().ME).name+' invited you to '+m.curG().name+' on Atlas: '+URL;
  $('#mkCopy').onclick=()=>{ (navigator.clipboard?navigator.clipboard.writeText(URL):Promise.reject()).then(()=>m.toast('Invite link copied'),()=>m.toast('Invite link copied')); };
  m.body().querySelectorAll('[data-via]').forEach(b=>b.onclick=()=>{ const k=b.dataset.via, t=encodeURIComponent(TXT);
    if(k==='sms') location.href='sms:?&body='+t; else if(k==='wa') window.open('https://wa.me/?text='+t,'_blank'); else if(k==='mail') location.href='mailto:?subject='+encodeURIComponent('Join me on Atlas')+'&body='+t; else showQR(URL); });
  $('#mkShare').onclick=()=>{ if(navigator.share) navigator.share({title:'Join me on Atlas',text:m.user(M().ME).name+' invited you to '+m.curG().name,url:'https://'+LINK}).catch(()=>{}); else nativeSheet(); };
  if(native) nativeSheet(); }
function showQR(url){ let o=$('#mkNat'); if(o) o.remove(); o=document.createElement('div'); o.id='mkNat';
  o.innerHTML=`<div class="mknat mkqr"><div class="mknathd"><div><b>Scan to join</b><small>${LINK}</small></div><span class="mknatx">✕</span></div><img alt="QR code" src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(url)}"></div>`;
  document.body.appendChild(o); o.onclick=e=>{ if(e.target===o||e.target.closest('.mknatx')) o.remove(); }; }
function nativeSheet(){ const m=M(); let o=$('#mkNat'); if(o) o.remove(); o=document.createElement('div'); o.id='mkNat';
  o.innerHTML=`<div class="mknat"><div class="mknathd"><div class="mknatth">${av(m.user(M().ME),40)}</div><div><b>Join me on Atlas</b><small>${LINK}</small></div><span class="mknatx">✕</span></div>
   <div class="mknatppl">${[['Noor','#b0a8c8'],['Felix','#a8c3b6'],['Priya','#d8b79c'],['Sam','#9fb6d1']].map(([n,c])=>`<span><i style="background:${c}">${n[0]}</i><small>${n}</small></span>`).join('')}</div>
   <div class="mknatapps">${[['#34c759','Messages'],['#25d366','WhatsApp'],['#1e88e5','Mail'],['#8e8e93','More']].map(([c,l])=>`<span><i style="background:${c}"></i><small>${l}</small></span>`).join('')}</div>
   <div class="mknatlist"><div>Copy <span>⧉</span></div><div>Add to Reading List <span>∞</span></div></div></div>`;
  document.body.appendChild(o); o.onclick=e=>{ if(e.target===o||e.target.closest('.mknatx')) o.remove(); }; }
function injectEntries(r){ const m=M(), b=m.body();
  if(r==='groups'){ const h=b.querySelector('.sub'); if(h&&!b.querySelector('.mkinvbtn')) h.insertAdjacentHTML('afterend',`<button class="btn mkinvbtn" onclick="location.hash='#/invite'">＋ Invite</button>`);
    b.querySelectorAll('.gcard .gavs').forEach(g=>g.insertAdjacentHTML('beforeend',`<a class="gm mkgadd" href="#/invite" onclick="event.stopPropagation()"><span class="av">＋</span><small>Invite</small></a>`)); }
  if(r==='profile'){ const s=b.querySelector('#shareSm'); if(s&&!b.querySelector('.mkinvsm')) s.insertAdjacentHTML('beforebegin',`<button class="sharesm mkinvsm" onclick="location.hash='#/invite'">＋ Invite</button>`);
  }
  if(r==='otherprofile'){ const vm=b.querySelector('#viewMap'); const uid=location.hash.split('/')[2]; if(vm&&!b.querySelector('.mkfr')) vm.insertAdjacentHTML('afterend',`<button class="btn ghost mkfr" onclick="location.hash='#/friend/${uid}'">🏅 ${m.esc(m.user(uid).name)}'s rankings</button>`); }
}
// ---------- 2) for you ----------
let FYT='all';
function recs(){ const m=M(), mine=ratingsC(M().ME), seen=new Set(mine.map(x=>x.c+'|'+(x.n||''))), mineC=new Set(mine.filter(x=>x.t==='country').map(x=>x.c));
  const taste={}; mine.forEach(x=>{ taste[x.t]=(taste[x.t]||[]); taste[x.t].push(RT[x.v][2]); }); const tav=t=>taste[t]?taste[t].reduce((a,b)=>a+b,0)/taste[t].length:2.5;
  const C={}; friends().forEach(u=>ratingsC(u.id).forEach(x=>{ const k=x.c+'|'+(x.n||''); if(seen.has(k)) return; (C[k]=C[k]||{c:x.c,n:x.n,t:x.t,by:[]}).by.push({u,x}); }));
  const MI={}; mine.forEach(x=>MI[x.c+'|'+(x.n||'')]=RT[x.v][2]);
  const SIM={}; friends().forEach(u=>{ let d=0,k=0; ratingsC(u.id).forEach(x=>{ const j=MI[x.c+'|'+(x.n||'')]; if(j){ d+=Math.abs(j-RT[x.v][2]); k++; } }); SIM[u.id]={w:k?Math.max(.05,1-d/k/3):.3,k}; });
  return Object.values(C).map(r=>{ const love=r.by.filter(b=>b.x.v==='love'), avg=r.by.reduce((a,b)=>a+RT[b.x.v][2],0)/r.by.length, top=r.by.find(b=>b.x.rank===1);
    let ws=0,wv=0; r.by.forEach(b=>{ const w=SIM[b.u.id].w; ws+=w; wv+=w*RT[b.x.v][2]; }); r.score=Math.round((wv/ws-1)/3*100);
    r.why=[love.length>1?`${love.length} friends loved it`:love.length?`${love[0].u.name} loved it`:`${r.by.length} friend${r.by.length>1?'s':''} rated it ${RT[r.by[0].x.v][0]}`];
    r.love=love; return r; }).filter(r=>r.by.some(b=>b.x.v!=='no')).sort((a,b)=>b.score-a.score||b.love.length-a.love.length); }
function showForYou(){ const m=M(), all=recs(), L=all.filter(r=>FYT==='all'||r.t===FYT||(FYT==='site'&&r.t==='site'));
  const card=(r,i)=>`<a class="card mkrec${i===0?' mktop':''}" href="${placeHref(r)}"><div class="row">${art(r)}<div style="flex:1;min-width:0"><b>${m.esc(nm(r))}</b><div class="sub">${subl(r)}</div></div><div class="mkmatch"><b>${r.score}%</b><small>match <button type="button" class="mkinfo" aria-label="How match works">i</button></small></div></div>
    <div class="mkwhy">${stack((r.love.length?r.love:r.by).map(b=>b.u))}<span><b>${m.esc(r.why[0])}</b></span></div>
    <div class="mkvotes">${r.by.map(b=>`<span title="${m.esc(b.u.name)}">${RT[b.x.v][0]} ${m.esc(b.u.name)}</span>`).join('')}<button class="mkwish" onclick="event.preventDefault();MK.toast('Added to wish list')">☆ Wish list</button></div></a>`;
  m.openSheet(`${atlasTog(1)}<h2>For you</h2><div class="sub">Places you haven't been, ranked by how friends with taste like yours rated them.</div>
   <h3 class="lbgh lbtop">${grpPill()}<select class="mksort" aria-label="Sort"><option>Best match</option><option>Most loved</option><option>Closest to home</option></select></h3>
   <div class="seg mkseg">${[['all','All'],['country','Countries'],['city','Cities'],['site','UNESCO']].map(([k,l])=>`<button data-k="${k}" class="${FYT===k?'on':''}">${l}</button>`).join('')}</div>
   <div class="clist">${L.slice(0,12).map(card).join('')||'<div class="sub">Nothing yet</div>'}</div>`,'full');
  m.body().querySelectorAll('.mkseg button').forEach(b=>b.onclick=()=>{ FYT=b.dataset.k; showForYou(); });
  m.body().querySelectorAll('.mkinfo').forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); let t=document.querySelector('.mktip'); if(t){ t.remove(); if(t._b===b) return; } t=document.createElement('div'); t.className='mktip'; t._b=b; t.textContent=MATCHTIP; document.body.appendChild(t); const r=b.getBoundingClientRect(); t.style.top=(r.bottom+8)+'px'; t.style.left=Math.max(10,Math.min(innerWidth-270,r.right-250))+'px'; setTimeout(()=>addEventListener('click',()=>t.remove(),{once:true}),0); }); }
// ---------- 3) friends' rankings ----------
function showPlace(c,n){ const m=M(), t=n?typeOf(c,n):'country', rows=[];
  m.S.users.forEach(u=>{ const x=ratingsC(u.id).find(y=>y.c===c&&(y.n||null)===(n||null)); rows.push({u,x}); });
  const rated=rows.filter(r=>r.x).sort((a,b)=>b.x.sc-a.x.sc), not=rows.filter(r=>!r.x), cnt=k=>rated.filter(r=>r.x.v===k).length, avg=rated.length?rated.reduce((a,r)=>a+RT[r.x.v][2],0)/rated.length:0;
  const P=(window.PLACES||{})[c]||{}, opts=[['','🌍 '+m.cname(c)],...(P.city||[]).slice(0,10).map(x=>[x,'🏙️ '+x]),...(P.site||[]).map(x=>[x,'🏛️ '+x])];
  m.openSheet(`<div class="row mehead">${art({c,n},1)}<div style="flex:1;min-width:0"><h2 style="margin:0">${m.esc(n||m.cname(c))}</h2><div class="sub">${subl({c,n,t})}</div></div></div>
   <select class="mkplace" aria-label="Place">${opts.map(([v,l])=>`<option value="${m.esc(v)}"${(n||'')===v?' selected':''}>${m.esc(l)}</option>`).join('')}</select>
   <h3 class="lbgh lbtop">${grpPill()}</h3>
   <div class="card mkverdict"><div class="mkvh"><b>${avg>=3.5?'Group favourite':avg>=2.8?'Well liked':'Mixed reviews'}</b><span>${rated.length} of ${rows.length} rated</span></div>
    <div class="mkbar">${['love','rec','neutral','no'].map(k=>cnt(k)?`<i class="v-${k}" style="flex:${cnt(k)}">${RT[k][0]} ${cnt(k)}</i>`:'').join('')}</div></div>
   <h3>How friends ranked it</h3>${rated.map((r,i)=>`<a class="card lbrow mkfrow" href="#/friend/${r.u.id}"><div class="row"><div class="rank">${i+1}</div>${av(r.u)}<div class="lbn"><b class="lbname">${m.esc(m.dn(r.u))}</b><div class="sub">${ofLbl(r.x)} for ${r.u.id===M().ME?'you':m.esc(r.u.name)}</div></div><span class="mkrt v-${r.x.v}">${RT[r.x.v][0]}<small>${RT[r.x.v][1]}</small></span><span class="lbchev">›</span></div></a>`).join('')}
   ${not.length?`<div class="sub mknot">Not been yet: ${not.map(r=>`${av(r.u)} ${m.esc(m.dn(r.u))}`).join(' ')}</div>`:''}`,'full');
  const s=m.body().querySelector('.mkplace'); s.onchange=()=>location.hash=`#/place/${c}${s.value?'/'+encodeURIComponent(s.value):''}`; }
let FRT='country';
function showFriend(uid){ const m=M(), u=m.user(uid)||friends()[0], L=ratingsC(u.id).filter(x=>x.t===FRT||(FRT==='site'&&x.t==='site')).sort((a,b)=>a.rank-b.rank), mine=ratingsC(M().ME);
  m.openSheet(`<div class="row mehead">${av(u,52)}<div style="flex:1"><h2 style="margin:0" class="pname">${m.esc(u.name)}'s rankings</h2><div class="sub">${ratingsC(u.id).length} places rated after trips</div></div></div>
   <select class="mkfsel" aria-label="Friend">${friends().map(f=>`<option value="${f.id}"${f.id===u.id?' selected':''}>${m.esc(f.name)}</option>`).join('')}</select>
   <div class="seg mkseg">${[['country','Countries'],['city','Cities'],['site','UNESCO'],['nature','Nature']].map(([k,l])=>`<button data-k="${k}" class="${FRT===k?'on':''}">${l}</button>`).join('')}</div>
   ${L.map(x=>{ const j=mine.find(y=>y.c===x.c&&(y.n||null)===(x.n||null)); return `<a class="card lbrow mkfrow" href="${placeHref(x)}"><div class="row"><div class="rank">${x.rank}</div>${art(x)}<div class="lbn"><b class="lbname">${m.esc(nm(x))}</b><div class="sub">${x.n?m.esc(m.cname(x.c))+' · ':''}${j?`You: ${RT[j.v][0]} #${j.rank}`:'<span class="mkunv">You haven\'t been</span>'}</div></div><span class="mkrt v-${x.v}">${RT[x.v][0]}<small>${RT[x.v][1]}</small></span></div></a>`; }).join('')||'<div class="sub">No ratings yet</div>'}`,'full');
  m.body().querySelectorAll('.mkseg button').forEach(b=>b.onclick=()=>{ FRT=b.dataset.k; showFriend(u.id); });
  const s=m.body().querySelector('.mkfsel'); s.onchange=()=>location.hash='#/friend/'+s.value; }
// ---------- router hook ----------
const navOn=r=>document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));
window.MKROUTE=h=>{ const r=h[0];
  const enh=()=>setTimeout(()=>window.dispatchEvent(new Event('mk-enh')),0);
  if(r==='invite'){ navOn('profile'); showInvite(h[1]==='share'); return true; }
  if(r==='foryou'){ navOn('passport'); showForYou(); enh(); return true; }
  if(r==='place'){ navOn('passport'); showPlace(h[1],h[2]?decodeURIComponent(h[2]):null); return true; }
  if(r==='friend'){ navOn('leaderboard'); showFriend(h[1]); return true; }
  if(r==='passport') setTimeout(()=>{ const b=M().body(); if(b&&!b.querySelector('.mktog')) b.insertAdjacentHTML('afterbegin',atlasTog(0)); },0);
  if(r==='country'&&h[1]&&h[2]!=='t') setTimeout(()=>{ const b=M().body(), c=h[1]; if(!b||b.querySelector('.mkcbtn')) return; const t=b.querySelector('.tiles'); if(t) t.insertAdjacentHTML('afterend',`<a class="btn ghost mkcbtn" href="#/place/${c}">🏅 How friends rated ${M().esc(M().cname(c))}</a>`); },0);
  if(r==='groups') setTimeout(()=>injectEntries('groups'),0);
  if(r==='profile') setTimeout(()=>injectEntries(!h[1]||h[1]===M().ME?'profile':'otherprofile'),0);
  return false; };
})();
