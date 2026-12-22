// Explorers Club group chat: front-end only prototype. Seeded fictional messages; user's own messages + reactions in localStorage.
(function(){
const CK='atlas.chat.v1';
const P='<svg viewBox="0 0 24 30" width="22" height="28" style="left:%L;top:%Tpx"><path d="M12 29C6 21.5 2 16.6 2 11.2A10 10 0 0122 11.2C22 16.6 18 21.5 12 29z" fill="#f0705f"/><circle cx="12" cy="11" r="4" fill="#fff"/></svg>';
const pin=(l,t)=>P.replace('%L',l).replace('%T',t);
const fl=c=>`assets/flags-circle/${c}.svg`;
const SEED=[
 {t:'sys',x:'Today'},
 {id:'s1',u:'kiri',trip:{c:'pe',n:'Peru',d:'9 days',s:'Cusco · Sacred Valley · Machu Picchu',pts:'+120 pts · new country',pins:[['30%',24],['52%',40],['70%',18]]},r:{'🔥':3,'😍':2,'🦙':1}},
 {id:'s2',u:'ingrid',x:'Machu Picchu at sunrise?? Adding Peru to my wishlist 📍',r:{'❤️':2}},
 {id:'s3',u:'mateo',x:'Kiri just took the Peru crown 👑 I was top explorer there for 2 years'},
 {t:'sys',x:'👑 Kiri is now top explorer in Peru'},
 {id:'s4',u:'jeff',x:"Ok I'm in. Who wants Japan next spring?"},
 {id:'s5',u:'jeff',trip:{c:'jp',n:'Japan',d:'Kyoto',s:"Pinned for the club's 2027 trip",pins:[['44%',30]],row:['jp','vn','pe']},r:{'👍':3}},
 {id:'s6',u:'bao',x:'Count me in! Could add Vietnam after, Hội An is 5h away',r:{'🙌':2}}
];
const MINE0={s1:'🔥',s6:'🙌'};
function load(){ let d; try{ d=JSON.parse(localStorage.getItem(CK)); }catch(e){} return d&&typeof d==='object'?{sent:d.sent||[],mine:d.mine||{...MINE0}}:{sent:[],mine:{...MINE0}}; }
const store=d=>localStorage.setItem(CK,JSON.stringify(d));
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U=id=>(window.SEED_USERS||[]).find(s=>s.id===id)||{id,name:id,color:'#8a8494'};
function av(id){ const u=U(id); const k=id===window.ATLAS_ME?(localStorage.getItem('atlas.avatar')||u.avatar):u.avatar; return `<span class="av" style="background:${k?'transparent':u.color}">${k?`<img class="avi" src="assets/avatars/${k}${/^p\d+$/.test(k)?'.webp':'.svg'}" alt="">`:E((u.name||'?')[0])}</span>`; }
const MEMBERS=['jeff','ingrid','mateo','kiri','bao'];
let TAB='chat';
function reacts(m,d){ const r={...(m.r||{})}, mine=d.mine[m.id]; if(mine) r[mine]=(r[mine]||0)+1; const ks=Object.keys(r); return ks.length?`<div class="reacts">${ks.map(k=>`<button type="button" data-m="${m.id}" data-e="${k}" class="${mine===k?'mine':''}">${k} ${r[k]}</button>`).join('')}</div>`:''; }
function tripCard(m){ const t=m.trip, u=U(m.u), me=m.u===window.ATLAS_ME; return `<a class="trip" href="#/country/${t.c.toUpperCase()}"><div class="tmap">${t.pins.map(p=>pin(p[0],p[1])).join('')}</div><div class="tb">${me?'':`<div class="who" style="color:${u.color};font:800 11.5px Nunito">${E(u.name)} shared a trip</div>`}<div class="tt"><img src="${fl(t.c)}" alt="">${E(t.n)} · ${E(t.d)}</div><div class="ts">${E(t.s)}</div>${t.pts?`<span class="tpts">${E(t.pts)}</span>`:''}${t.row?`<div class="pinrow">${t.row.map(c=>`<img src="${fl(c)}" alt="">`).join('')}</div>`:''}</div></a>`; }
function msgHtml(m,d){ if(m.t==='sys') return `<div class="sys">${E(m.x)}</div>`; const me=m.u===window.ATLAS_ME, u=U(m.u);
  const inner=m.trip?tripCard(m):`<div class="bub">${me?'':`<div class="who" style="color:${u.color}">${E(u.name)}</div>`}${E(m.x)}</div>`;
  return `<div class="msg${me?' me':''}">${av(m.u)}<div>${inner}${reacts(m,d)}</div></div>`; }
function render(){
  const d=load(), all=SEED.concat(d.sent), body=document.getElementById('sheetBody');
  let h=`<div class="chx"><div class="ch-head"><div class="ch-stack">${MEMBERS.map(av).join('')}</div><div><h2>Explorers Club</h2><div class="sub">${MEMBERS.length} members · Friends league</div></div></div>
<div class="chseg" role="tablist">${['chat','trips','pins'].map(t=>`<button type="button" data-t="${t}" class="${TAB===t?'on':''}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div>`;
  if(TAB==='chat') h+=`<div class="thread">${all.map(m=>msgHtml(m,d)).join('')}<div class="typing"><i></i><i></i><i></i> Ingrid is typing…</div></div>
<form class="composer" id="chForm"><button type="button" class="ib" id="chPin" aria-label="Share a pin">📍</button><input id="chIn" maxlength="500" autocomplete="off" placeholder="Message Explorers Club…"><button type="button" class="ib" id="chTrip" aria-label="Share a trip">✈️</button><button class="ib send" aria-label="Send">➤</button></form>`;
  else if(TAB==='trips') h+=`<div class="chlist">${all.filter(m=>m.trip&&m.trip.pts).map(m=>`<a class="chrow" href="#/country/${m.trip.c.toUpperCase()}"><img class="fl" src="${fl(m.trip.c)}" alt=""><div><b>${E(m.trip.n)} · ${E(m.trip.d)}</b><small>${E(U(m.u).name)} · ${E(m.trip.s)}</small></div><span class="r">${E(m.trip.pts.split(' ·')[0])}</span></a>`).join('')}</div>`;
  else h+=`<div class="chlist">${[['jp','Japan','Kyoto · club trip 2027','👍 3'],['vn','Vietnam','Hội An · after Japan','🙌 2'],['pe','Peru','Machu Picchu · on Ingrid\'s wishlist','📍']].map(p=>`<a class="chrow" href="#/country/${p[0].toUpperCase()}"><img class="fl" src="${fl(p[0])}" alt=""><div><b>${p[1]}</b><small>${E(p[2])}</small></div><span class="r">${p[3]}</span></a>`).join('')}</div>`;
  body.innerHTML=h+'</div>';
  body.querySelectorAll('.chseg button').forEach(b=>b.onclick=()=>{ TAB=b.dataset.t; render(); });
  body.querySelectorAll('.reacts button').forEach(b=>b.onclick=()=>{ const d=load(); d.mine[b.dataset.m]=d.mine[b.dataset.m]===b.dataset.e?null:b.dataset.e; if(!d.mine[b.dataset.m]) delete d.mine[b.dataset.m]; store(d); const st=sc().scrollTop; render(); sc().scrollTop=st; });
  const f=body.querySelector('#chForm'); if(f){ const inp=f.querySelector('#chIn');
    const send=m=>{ const d=load(); m.id='u'+Date.now(); m.u=window.ATLAS_ME; m.r={}; d.sent.push(m); store(d); render(); toBottom(); };
    f.onsubmit=e=>{ e.preventDefault(); const x=inp.value.trim(); if(x) send({x}); };
    f.querySelector('#chPin').onclick=()=>send({x:'📍 Pinned Iceland for a future club trip'});
    f.querySelector('#chTrip').onclick=()=>send({trip:{c:'pt',n:'Portugal',d:'Lisbon',s:'Shared from my Atlas',pins:[['40%',32]]}});
  }
}
const sc=()=>document.getElementById('sheet');
const toBottom=()=>{ const s=sc(); s.scrollTop=s.scrollHeight; requestAnimationFrame(()=>{ s.scrollTop=s.scrollHeight; const i=document.getElementById('chIn'); if(i && matchMedia('(hover:hover)').matches) i.focus(); }); };
window.showChat=function(open){ open(); TAB='chat'; render(); toBottom(); };
})();
