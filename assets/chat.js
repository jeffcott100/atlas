// Explorers Club group chat: front-end only prototype. Seeded fictional messages; user's own messages + reactions in localStorage.
(function(){
const CK='atlas.chat.v3';
const P='<svg viewBox="0 0 24 30" width="22" height="28" style="left:%L;top:%Tpx"><path d="M12 29C6 21.5 2 16.6 2 11.2A10 10 0 0122 11.2C22 16.6 18 21.5 12 29z" fill="#f0705f"/><circle cx="12" cy="11" r="4" fill="#fff"/></svg>';
const pin=(l,t)=>P.replace('%L',l).replace('%T',t);
const fl=c=>`assets/flags-circle/${c}.svg`;
const SEED=[
 {t:'sys',x:'Sat, Dec 19'},
 {t:'sys',x:'Amara joined Explorers Club 👋'},
 {id:'s01',u:'amara',x:'Hi all! Theo said this is where the serious map-colourers hang out 🗺️',r:{'👋':3,'🎉':2}},
 {id:'s02',u:'theo',x:'Welcome! Fair warning, Mateo will ask about your country count within 5 minutes',r:{'😂':4}},
 {id:'s03',u:'mateo',x:'…so what is your country count 👀',r:{'😂':5,'💯':1}},
 {id:'s04',u:'amara',trip:{c:'na',n:'Namibia',d:'12 days',s:'Windhoek · Sossusvlei · Etosha',sc:{c:[0,31],t:[288,319]},pins:[['42%',30],['30%',44],['56%',16]]},r:{'🤩':3,'🔥':2}},
 {t:'sys',x:'Sun, Dec 20'},
 {id:'s05',u:'theo',x:'Just hit 40 UNESCO sites 🏛️ Wadden Sea finally counts',r:{'👏':3,'🎉':1}},
 {t:'sys',x:'🏅 Theo unlocked the UNESCO 40 badge'},
 {id:'s06',u:'bao',x:'Christmas plans anyone? I am stuck between Hội An and Luang Prabang',r:{'🤔':2}},
 {id:'s07',u:'ingrid',x:'Luang Prabang! The alms walk at dawn is unreal',r:{'❤️':2,'🙏':1}},
 {t:'sys',x:'Mon, Dec 21'},
 {id:'s08',u:'jeff',trip:{c:'is',n:'Iceland',d:'Ring Road',s:'Shortlist for a winter aurora trip',pins:[['36%',26],['60%',36]],row:['is','no','fi']},r:{'🏔️':2,'👍':2}},
 {id:'s09',u:'ingrid',x:'Tromsø over Reykjavík for auroras, trust the Swede 😎',r:{'😂':3}},
 {t:'sys',x:'Yesterday'},
 {id:'s10',u:'amara',x:'Mateo is still ahead of me in Argentina, but only just 😤',r:{'🔥':2}},
 {id:'s11',u:'mateo',x:'Home advantage, I was born there 🇦🇷',r:{'😂':3}},
 {t:'sys',x:'Today'},
 {id:'s1',u:'kiri',trip:{c:'pe',n:'Peru',d:'9 days',s:'Cusco · Sacred Valley · Machu Picchu',sc:{c:[0,28],t:[412,440]},pins:[['30%',24],['52%',40],['70%',18]]},r:{'🔥':3,'😍':2,'🦙':1}},
 {id:'s2',u:'ingrid',x:'Machu Picchu at sunrise?? Adding Peru to my wishlist 📍',r:{'❤️':2}},
 {id:'s3',u:'mateo',x:'Kiri just took the Peru crown 👑 I was top explorer there for 2 years'},
 {t:'sys',x:'👑 Kiri is now top explorer in Peru'},
 {id:'s4',u:'jeff',x:"Ok I'm in. Who wants Japan next spring?"},
 {id:'s5',u:'jeff',trip:{c:'jp',n:'Japan',d:'Kyoto',s:"Club trip idea for spring 2027",pins:[['44%',30]],row:['jp','vn','pe']},r:{'👍':3}},
 {id:'s6',u:'bao',x:'Count me in! Could add Vietnam after, Hội An is 5h away',r:{'🙌':2}}
];
const MINE0={s1:'🔥',s6:'🙌',s03:'😂',s07:'❤️'};
function load(){ let d; try{ d=JSON.parse(localStorage.getItem(GRP().id==='friends'?CK:CK+'.'+GRP().id)); }catch(e){} return d&&typeof d==='object'?{sent:d.sent||[],mine:d.mine||{...MINE0}}:{sent:[],mine:{...MINE0}}; }
const store=d=>localStorage.setItem(GRP().id==='friends'?CK:CK+'.'+GRP().id,JSON.stringify(d));
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U=id=>(window.SEED_USERS||[]).find(s=>s.id===id)||{id,name:id,color:'#8a8494'};
function av(id){ const u=U(id); const k=id===window.ATLAS_ME?(localStorage.getItem('atlas.avatar')||u.avatar):u.avatar; return `<span class="av" style="background:${!k?u.color:/^p\d+$/.test(k)&&+k.slice(1)<24?'transparent':`color-mix(in srgb, ${u.color} 32%, #fff)`}">${k?`<img class="avi" src="assets/avatars/${k}${/^p\d+$/.test(k)?'.webp':'.svg'}" alt="">`:E((u.name||'?')[0])}</span>`; }
const GRP=()=>(window.ATLAS_GROUP&&window.ATLAS_GROUP())||{id:'friends',name:'Explorers Club',members:['jeff','ingrid','mateo','kiri','bao']};
const EMO=['👍','❤️','😂','😮','😢','🔥','😍','🙌','🎉','👏','🤩','😎','🥳','🤯','👑','✈️','🌍','🏔️','🏖️','🗺️','📍','🦙','🍜','🍕','☕','🍷','🙏','💯','👀','🤔'];
let TAB='chat';
function reacts(m,d){ const r={...(m.r||{})}, mine=d.mine[m.id]; if(mine) r[mine]=(r[mine]||0)+1; const ks=Object.keys(r); return `<div class="reacts">${ks.map(k=>`<button type="button" data-m="${m.id}" data-e="${E(k)}" class="${mine===k?'mine':''}">${E(k)} ${r[k]}</button>`).join('')}<button type="button" class="radd" data-m="${m.id}" aria-label="Add reaction">☺︎+</button></div>`; }
function tripCard(m){ const t=m.trip, u=U(m.u), me=m.u===window.ATLAS_ME, sc=t.sc; const hd=sc?`<div class="who" style="color:${u.color};font:800 11.5px Nunito">${me?'You':E(u.name)} added a trip</div>`:''; return `<a class="trip" href="#/country/${t.c.toUpperCase()}" data-u="${E(m.u)}" data-c="${t.c.toUpperCase()}"><div class="tmap">${t.pins.map(p=>pin(p[0],p[1])).join('')}</div><div class="tb">${hd}<div class="tt"><img class="rf" src="https://flagcdn.com/w80/${t.c}.png" alt="">${E(t.n)} · ${E(t.d)}</div><div class="ts">${E(t.s)}</div>${sc?`<span class="tpts">${E(t.n)} ${sc.c[0]} → ${sc.c[1]}</span> <span class="tpts">Total ${sc.t[0]} → ${sc.t[1]}</span>`:''}${t.row?`<div class="pinrow">${t.row.map(c=>`<img src="${fl(c)}" alt="">`).join('')}</div>`:''}</div></a>`; }
function msgHtml(m,d){ if(m.t==='sys') return `<div class="sys">${E(m.x)}</div>`; const me=m.u===window.ATLAS_ME, u=U(m.u);
  const inner=m.trip?tripCard(m):`<div class="bub">${me?'':`<div class="who" style="color:${u.color}">${E(u.name)}</div>`}${E(m.x)}</div>`;
  return `<div class="msg${me?' me':''}">${av(m.u)}<div>${inner}${reacts(m,d)}</div></div>`; }
function bind(root){
  root.querySelectorAll('.reacts button:not(.radd)').forEach(b=>b.onclick=()=>setMine(b.dataset.m,b.dataset.e));
  root.querySelectorAll('.radd').forEach(b=>b.onclick=e=>{ e.stopPropagation(); picker(b); });
  root.querySelectorAll('a.trip').forEach(a=>a.onclick=e=>{ e.preventDefault(); if(window.atlasViewTrip) window.atlasViewTrip(a.dataset.u,a.dataset.c); else location.hash=a.getAttribute('href'); });
}
function appendMsg(m,d){ const th=document.querySelector('#sheetBody .thread'); if(!th){ render(); return; } const t=document.createElement('template'); t.innerHTML=msgHtml(m,d).trim(); const el=t.content.firstChild, ty=th.querySelector('.typing'); th.insertBefore(el,ty); bind(el); }
function render(){
  const g=GRP(), MEMBERS=g.members, d=load(), seed=g.id==='friends'?SEED:[{t:'sys',x:'Welcome to '+g.name+' chat 👋'}], all=seed.concat(d.sent), body=document.getElementById('sheetBody');
  let h=`<div class="chx"><div class="ch-head"><div class="ch-stack">${MEMBERS.slice(0,6).map(av).join('')}</div><div><h2>${E(g.name)}</h2><div class="sub">${MEMBERS.length} members</div></div></div>`;
  h+=`<div class="thread">${all.map(m=>msgHtml(m,d)).join('')}<div class="typing"><i></i><i></i><i></i> Ingrid is typing…</div></div>
<form class="composer" id="chForm"><input id="chIn" maxlength="500" autocomplete="off" placeholder="Message ${E(g.name)}…"><button class="ib send" aria-label="Send">➤</button></form>`;
  body.innerHTML=h+'</div>';
  bind(body);
  const f=body.querySelector('#chForm'); if(f){ const inp=f.querySelector('#chIn');
    const send=m=>{ const d=load(); m.id='u'+Date.now(); m.u=window.ATLAS_ME; m.r={}; d.sent.push(m); store(d); inp.value=''; appendMsg(m,d); toBottom(); };
    f.onsubmit=e=>{ e.preventDefault(); const x=inp.value.trim(); if(x) send({x}); };
  }
}
function setMine(id,e){ const d=load(); d.mine[id]=d.mine[id]===e?null:e; if(!d.mine[id]) delete d.mine[id]; store(d); const st=sc().scrollTop; render(); sc().scrollTop=st; }
function picker(btn){ document.querySelectorAll('.empick').forEach(x=>x.remove()); const p=document.createElement('div'); p.className='empick';
  p.innerHTML=`<div class="emgrid">${EMO.map(e=>`<button type="button">${e}</button>`).join('')}</div><form class="emown"><input maxlength="8" placeholder="Any emoji…" aria-label="Type or paste any emoji"><button>Add</button></form>`;
  document.body.appendChild(p); const id=btn.dataset.m;
  const place=()=>{ if(!btn.isConnected){ close(); return; } const r=btn.getBoundingClientRect(), W=innerWidth, H=innerHeight, w=p.offsetWidth, h=p.offsetHeight; let x=Math.min(Math.max(8,r.left), W-w-8); if(r.right-w>=8 && r.left+w>W-8) x=r.right-w; let y=r.bottom+4; if(y+h>H-8 && r.top-h-4>=8) y=r.top-h-4; y=Math.max(8,Math.min(y,H-h-8)); p.style.left=x+'px'; p.style.top=y+'px'; };
  const close=()=>{ p.remove(); document.removeEventListener('click',oc,true); document.removeEventListener('keydown',ok); removeEventListener('resize',place); document.removeEventListener('scroll',place,true); };
  const oc=ev=>{ if(!p.contains(ev.target)){ close(); if(ev.target.closest&&ev.target.closest('.radd')===btn) ev.stopPropagation(); } }, ok=ev=>{ if(ev.key==='Escape') close(); };
  place(); addEventListener('resize',place); document.addEventListener('scroll',place,true); document.addEventListener('keydown',ok);
  p.querySelectorAll('.emgrid button').forEach(b=>b.onclick=ev=>{ ev.stopPropagation(); close(); setMine(id,b.textContent); });
  p.querySelector('form').onsubmit=ev=>{ ev.preventDefault(); const v=p.querySelector('input').value.trim(); const m=v.match(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*|[\u{1F1E6}-\u{1F1FF}]{2}/u); if(m){ close(); setMine(id,m[0]); } else p.querySelector('input').placeholder='Emoji only'; };
  p.onclick=ev=>ev.stopPropagation(); setTimeout(()=>document.addEventListener('click',oc,true),0); }
const sc=()=>document.getElementById('sheet');
const toBottom=()=>{ const s=sc(); s.scrollTop=s.scrollHeight; requestAnimationFrame(()=>{ s.scrollTop=s.scrollHeight; const i=document.getElementById('chIn'); if(i && matchMedia('(hover:hover)').matches) i.focus(); }); };
window.showChat=function(open){ open(); TAB='chat'; render(); toBottom(); };
})();
