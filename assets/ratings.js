// Trip ratings swipe deck: after a trip is saved, rate each place once (Loved / Recommend / Don't). localStorage only, never scored.
(function(){
const RK='atlas.ratings';
const load=()=>{ try{ return JSON.parse(localStorage.getItem(RK))||{}; }catch(e){ return {}; } };
const store=(code,n,v)=>{ const d=load(), k=code+'|'+n; v?d[k]=v:delete d[k]; localStorage.setItem(RK,JSON.stringify(d)); };
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GR={City:['#7fb7d6','#dcecf3'],UNESCO:['#b9a6d6','#eeeaf3'],Nature:['#8fc9a0','#e3f3e6']};
const ICO={'love':'❤️','rec':'👍','no':'👎','neutral':'😐'};
const norm=v=>v==='skipped'||v==='skip'?'neutral':v;
let WHCI=null, H={};
const typeOf=(c,n)=>H.typeOf(c,n), cname=c=>H.cname(c), iso2=c=>H.iso2(c), ptxt=n=>H.ptxt?H.ptxt(n):n, avSrc=k=>H.avSrc(k), bannerUrl=c=>H.bannerUrl?H.bannerUrl(c):'', npIcon=n=>H.npIcon?H.npIcon(n):'';
const whcIco=n=>{ if(!WHCI){ WHCI={}; (window.WHC||[]).forEach(r=>{ WHCI[r[0]]=[r[5],r[4]]; }); } return WHCI[n]; };
function artOf(code,n,grp){ const b=(window.PLACE_BADGES||{})[n]; if(b) return 'assets/badges/'+b+'.svg';
  const w=whcIco(n); if(w&&w[0]) return 'assets/badges/'+w[0]+'.svg';
  if(grp==='Nature'&&typeof npIcon==='function'){ const i=npIcon(n); if(i) return 'assets/badges/'+i+'.svg'; }
  const bu=typeof bannerUrl==='function'?bannerUrl(code):''; return bu || flagSrc(code); }
const flagSrc=code=>{ const a=iso2(code); return a?'assets/flags-circle/'+a+'.svg':''; };
// Build cards: trip places (cities / UNESCO / nature) + parks & natural sites ticked with the trip.
function items(code,places,extras){ const out=[], seen=new Set();
  const add=(n,grp,kind)=>{ if(!n||seen.has(n)) return; seen.add(n); out.push({n,grp,kind,art:artOf(code,n,grp)}); };
  (places||[]).forEach(n=>{ const t=typeOf(code,n), w=whcIco(n);
    if(t==='City') add(n,'City','🏙️ City');
    else if(t==='UNESCO') add(n,w&&w[1]==='n'?'Nature':'UNESCO',w&&w[1]==='n'?'🌲 Nature · UNESCO':'🏛️ UNESCO site');
    else add(n,'Nature','🌲 Nature'); });
  (extras||[]).forEach(([n,k])=>add(n,'Nature',k==='np'?'🌲 National park':whcIco(n)?'🌲 Nature · UNESCO':'🌲 Nature'));
  return out; }
function open(o){ H=o.h||{}; const code=o.code, P=items(code,o.places,o.extras); if(!P.length) return;
  const N=P.length, cn=cname(code), fl=flagSrc(code), d=new Date(String(o.start||'').length>=7?String(o.start).slice(0,10)+'T12:00':Date.now()), dt=isNaN(d)?new Date():d;
  const mon=dt.toLocaleDateString('en-US',{month:'long',year:'numeric'}), short=dt.toLocaleDateString('en-US',{month:'short',year:'numeric'});
  const R0=load(), R=P.map(p=>norm(R0[code+'|'+p.n])||'neutral'); let i=0;
  const me=H.me, mc=H.countries||0, mp=H.nplaces||0;
  const ak=localStorage.getItem('atlas.avatar');
  const head=cls=>`<div class="trip ${cls}">${fl?`<img class="tf" src="${fl}" alt="">`:''}<div><b>${E(cn)} · ${N} place${N===1?'':'s'}</b>${E(mon)}</div></div>`;
  const root=document.createElement('div'); root.id='rateDeck'; root.setAttribute('role','dialog'); root.setAttribute('aria-label','Rate your trip');
  root.innerHTML=`<div class="wrap"><div class="prof"><div class="me"><span class="av" style="background:${E(me&&me.color||'#f08a7e')}">${ak?`<img src="${avSrc(ak)}" alt="">`:E((me&&me.name||'M')[0])}</span><div><h2>${E(me&&me.name||'Me')}</h2><small>${mp} places · ${mc} countries</small></div></div>${head('')}</div>
   <div class="screen"><div class="top"><button class="x" data-a="close" aria-label="Close">✕</button><h1>Rate your trip</h1><div class="prog"></div></div>
    <div class="bar"><i></i></div><div class="hints"><span class="l">◀ Don't recommend</span><span class="r">Recommend ▶</span></div>
    <div class="deck"></div>
    <div class="acts"><button class="n" data-a="left" title="Don't recommend" aria-label="Don't recommend">👎</button><button class="s" data-a="neutral" title="Neutral" aria-label="Neutral">😐</button><button class="y" data-a="right" title="Recommend" aria-label="Recommend">👍</button></div>
    <div class="lbls"><span>Don't</span><span class="s">Neutral</span><span>Recommend</span></div>
    <div class="panel" data-p="entry">${head('ptrip')}<div class="big">✅</div><h2>Trip saved!</h2><p>Swipe through your ${N} place${N===1?'':'s'} so friends<br>know what's worth it. Tap ❤️ if you loved it.</p><div class="thumbs">${P.map(p=>`<img src="${E(p.art)}" alt="">`).join('')}</div><button class="cta" data-a="start">Start swiping</button><button class="later" data-a="close">Maybe later</button></div>
    <div class="panel tall hide" data-p="done"></div></div></div>`;
  document.body.appendChild(root);
  const $=s=>root.querySelector(s), deck=$('.deck');
  const close=()=>{ root.remove(); document.removeEventListener('keydown',key); };
  const key=e=>{ if(e.key==='Escape') close(); else if(!$('[data-p=entry]').classList.contains('hide')||!$('[data-p=done]').classList.contains('hide')) return; else if(e.key==='ArrowLeft') fly('left'); else if(e.key==='ArrowRight') fly('right'); };
  document.addEventListener('keydown',key);
  function mk(k){ const p=P[k], c=document.createElement('div'), g=GR[p.grp];
    c.className='card'; c.innerHTML=`<div class="stamp y">RECOMMEND 👍</div><div class="stamp n">NOPE 👎</div><div class="ph" style="background:linear-gradient(160deg,${g[0]},${g[1]})"><span class="kind">${E(p.kind)}</span><button class="heart ${R[k]==='love'?'on':''}" title="Loved it" aria-label="Loved it">❤️</button><img class="art" src="${E(p.art)}" alt=""></div><div class="bd">${fl?`<img class="flag" src="${fl}" alt="">`:''}<div class="nm"><h3>${E(ptxt(p.n))}</h3><div class="when">${E(cn)}</div></div><span class="date">${E(short)}</span></div>`;
    const h=c.querySelector('.heart'); h.addEventListener('pointerdown',e=>e.stopPropagation()); h.onclick=e=>{ e.stopPropagation(); h.classList.add('on'); fly('love'); }; return c; }
  function render(){ deck.innerHTML=''; $('.prog').textContent=Math.min(i+1,N)+'/'+N; $('.bar i').style.width=(i/N*100)+'%';
    if(i>=N) return finish(); if(i+1<N){ const u=mk(i+1); u.classList.add('under'); deck.append(u); } const c=mk(i); deck.append(c); drag(c); }
  const stamps=(c,dx)=>{ const s=c.querySelectorAll('.stamp'); s[0].style.opacity=Math.max(0,dx/100); s[1].style.opacity=Math.max(0,-dx/100); };
  function fly(dir){ const c=deck.querySelector('.card:not(.under)'); if(!c||c.dataset.gone) return; c.dataset.gone=1;
    R[i]=dir==='love'?'love':dir==='right'?'rec':dir==='left'?'no':'neutral'; store(code,P[i].n,R[i]);
    const mv=dir==='left'?'left':'right'; if(dir==='left'||dir==='right') stamps(c,mv==='right'?120:-120);
    c.style.transition='transform .4s ease-in,opacity .4s'; c.style.transform=dir==='neutral'?'translateY(-120%) scale(.9)':mv==='right'?'translate(160%,-10%) rotate(25deg)':'translate(-160%,-10%) rotate(-25deg)'; c.style.opacity=0;
    const u=deck.querySelector('.under'); if(u){ u.style.transition='transform .3s'; u.style.transform='none'; } setTimeout(()=>{ i++; render(); },380); }
  function drag(c){ let sx,sy,on=false,dx=0;
    c.addEventListener('pointerdown',e=>{ on=true; sx=e.clientX; sy=e.clientY; c.setPointerCapture(e.pointerId); c.style.transition='none'; });
    c.addEventListener('pointermove',e=>{ if(!on) return; dx=e.clientX-sx; const dy=e.clientY-sy; c.style.transform=`translate(${dx}px,${dy*.3}px) rotate(${dx/14}deg)`; stamps(c,dx); });
    const end=()=>{ if(!on) return; on=false; if(dx>90) fly('right'); else if(dx<-90) fly('left'); else { c.style.transition='transform .25s'; c.style.transform=''; stamps(c,0); } dx=0; };
    c.addEventListener('pointerup',end); c.addEventListener('pointercancel',end); }
  function finish(){ const cnt=v=>R.filter(x=>x===v).length, lv=cnt('love'), y=cnt('rec'), n=cnt('no'), sk=cnt('neutral'), dn=$('[data-p=done]');
    $('.bar i').style.width='100%'; deck.innerHTML='';
    dn.innerHTML=`${head('ptrip')}<div class="big">🎉</div><h2>Trip rated!</h2><p>Friends will see your picks.</p><div class="sum"><div><b>${lv}</b><span>❤️ loved</span></div><div><b>${y}</b><span>👍 recommended</span></div><div><b>${n}</b><span>👎 don't</span></div><div><b>${sk}</b><span>😐 neutral</span></div></div><div class="list">${P.map((p,k)=>`<div class="row"><img src="${E(p.art)}" alt="">${E(ptxt(p.n))}<button type="button" class="ico" data-k="${k}" title="Tap to change rating" aria-label="Change rating">${ICO[R[k]]}</button></div>`).join('')}</div><button class="cta" data-a="close">Done</button>`;
    dn.querySelectorAll('.list .ico').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, nx={love:'rec',rec:'no',no:'neutral',neutral:'love'}[R[k]]||'love'; R[k]=nx; store(code,P[k].n,nx); b.textContent=ICO[nx]; const t=dn.querySelectorAll('.sum b'); ['love','rec','no','neutral'].forEach((v,j)=>t[j].textContent=cnt(v)); });
    dn.classList.remove('hide'); }
  root.addEventListener('click',e=>{ const a=e.target.closest('[data-a]'); if(!a) return; const v=a.dataset.a;
    if(v==='close') close(); else if(v==='start'){ $('[data-p=entry]').classList.add('hide'); i=0; render(); } else fly(v); });
  $('.prog').textContent='1/'+N; }
window.AtlasRate={open, get:(code,n)=>norm(load()[code+'|'+n])||null};
})();
