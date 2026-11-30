/* Portfolio sayt — umumiy skript. Barcha kontent /data/*.json fayllaridan olinadi. */
const ICONS = {
  building:'<path d="M3 21h18M4 10h16M12 3 3 8h18zM6 10v8M10 10v8M14 10v8M18 10v8"/>',
  scales:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2 -3 7a4 3 0 0 0 6 0L5 7m14 0-3 7a4 3 0 0 0 6 0l-3-7"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M8 7V4h8v3M3 13h18"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
};
const icon = (n, cls='ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||ICONS.star}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = d => { if(!d) return ''; const [y,m,dd] = d.split('-'); return dd ? `${dd}.${m}.${y}` : d; };
const ytId = u => (u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];

async function load(name){
  const r = await fetch(`data/${name}.json?v=${Date.now()}`);
  return r.ok ? r.json() : [];
}

const NAV = [
  ['index.html','Bosh sahifa'],['index.html#haqimda','Men haqimda'],['faoliyat.html','Faoliyat'],
  ['maqolalar.html','Maqolalar'],['video.html','Video'],['sertifikatlar.html','Sertifikatlar'],['index.html#kontakt','Kontaktlar']
];

function renderShell(p){
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelector('#nav').innerHTML = `
  <div class="wrap">
    <a href="index.html" class="logo"><span class="mono">${esc(p.monogram)}</span><span><b>${esc(p.ism)}</b><small>${esc(p.lavozim)}</small></span></a>
    <nav class="menu" id="menu">${NAV.map(([h,t])=>`<a href="${h}" class="${h===here?'active':''}">${t}</a>`).join('')}</nav>
    <div class="nav-right">
      <div class="nav-phone">${esc(p.telefon)}<small>${esc(p.ish_vaqti)}</small></div>
      <a href="index.html#kontakt" class="btn btn-line btn-sm">Bog'lanish</a>
      <button class="burger" aria-label="Menyu" onclick="document.getElementById('menu').classList.toggle('open')">☰</button>
    </div>
  </div>`;
  const s = p.ijtimoiy || {};
  const soc = [['telegram','TG'],['facebook','FB'],['linkedin','in'],['youtube','YT']].filter(([k])=>s[k]).map(([k,t])=>`<a href="${esc(s[k])}" target="_blank" rel="noopener">${t}</a>`).join('');
  document.querySelector('#footer').innerHTML = `
  <div class="watermark">${esc(p.monogram)}</div>
  <div class="wrap">
    <div class="fgrid">
      <div><a href="index.html" class="logo"><span class="mono">${esc(p.monogram)}</span><span><b>${esc(p.ism)}</b><small>${esc(p.lavozim)}</small></span></a>
        <p class="muted" style="margin-top:16px;font-size:13px">${esc(p.shior)}</p><div class="social">${soc}</div></div>
      <div><h4>Navigatsiya</h4><ul>${NAV.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>Bo'limlar</h4><ul>
        <li><a href="faoliyat.html#adliya">Adliya vazirligi</a></li><li><a href="faoliyat.html#sud">Sud tizimi</a></li>
        <li><a href="faoliyat.html#ombudsman">Biznes ombudsman</a></li><li><a href="faoliyat.html#hozirgi">Hozirgi faoliyat</a></li></ul></div>
      <div><h4>Kontaktlar</h4><ul>
        <li>☎ ${esc(p.telefon)}</li><li>✉ <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>
        <li>✈ <a href="${esc(p.telegram)}" target="_blank" rel="noopener">Telegram</a></li><li>⌖ ${esc(p.manzil)}</li><li>◷ ${esc(p.ish_vaqti)}</li></ul></div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()}. Barcha huquqlar himoyalangan.</span><span>${esc(p.ism)}</span></div>
  </div>`;
  document.title = document.title.replace('{ism}', p.ism);
}

/* ---------- card renderers ---------- */
const davrNomi = (davrlar,id) => davrlar.find(d=>d.id===id)?.nomi || id;

function articleCard(a, davrlar){
  const link = a.havola || a.fayl || '#';
  return `<article class="mcard rv">
    <a class="thumb" href="${esc(link)}" target="_blank" rel="noopener">${a.rasm?`<img src="${esc(a.rasm)}" alt="" loading="lazy">`:'<span class="ph">§</span>'}</a>
    <div class="mbody"><span class="tag">${esc(davrNomi(davrlar,a.davr))}</span>
      <span class="meta">${fmtDate(a.sana)}${a.manba?' · '+esc(a.manba):''}</span>
      <h3>${esc(a.sarlavha)}</h3><p>${esc(a.qisqa)}</p>
      <a class="more" href="${esc(link)}" target="_blank" rel="noopener">O'qish →</a></div></article>`;
}
function videoCard(v, davrlar){
  const id = ytId(v.youtube);
  const cover = v.muqova || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '');
  return `<article class="mcard rv" data-video="${esc(v.youtube||v.fayl)}" style="cursor:pointer">
    <div class="thumb">${cover?`<img src="${esc(cover)}" alt="" loading="lazy">`:'<span class="ph">▶</span>'}<span class="pl">▶</span>${v.davomiylik?`<span class="dur">${esc(v.davomiylik)}</span>`:''}</div>
    <div class="mbody"><span class="tag">${esc(davrNomi(davrlar,v.davr))}</span>
      <span class="meta">${fmtDate(v.sana)}${v.manba?' · '+esc(v.manba):''}</span><h3>${esc(v.sarlavha)}</h3></div></article>`;
}
function certCard(c, davrlar){
  return `<article class="mcard cert rv" data-img="${esc(c.rasm)}" style="cursor:pointer">
    <div class="thumb">${c.rasm?`<img src="${esc(c.rasm)}" alt="" loading="lazy">`:'<span class="ph">✦</span>'}</div>
    <div class="mbody"><span class="tag">${esc(davrNomi(davrlar,c.davr))}</span>
      <h3>${esc(c.sarlavha)}</h3><span class="meta">${esc(c.beruvchi)} · ${esc(c.yil)}</span></div></article>`;
}
const sortDesc = (arr, k='sana') => [...arr].sort((a,b)=>String(b[k]||b.yil||'').localeCompare(String(a[k]||a.yil||'')));

/* ---------- lightbox ---------- */
function lightbox(html){
  let lb = document.querySelector('.lb');
  if(!lb){ lb = document.createElement('div'); lb.className='lb';
    lb.innerHTML='<button class="lb-x" aria-label="Yopish">×</button><div class="lb-in"></div>';
    lb.addEventListener('click',e=>{ if(e.target===lb||e.target.classList.contains('lb-x')){lb.classList.remove('on');lb.querySelector('.lb-in').innerHTML='';}});
    document.body.appendChild(lb);}
  lb.querySelector('.lb-in').innerHTML = html; lb.classList.add('on');
}
document.addEventListener('click', e=>{
  const v = e.target.closest('[data-video]');
  if(v){ const src=v.dataset.video; const id=ytId(src);
    if(id) lightbox(`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`);
    else if(src) lightbox(`<video src="${esc(src)}" controls autoplay></video>`); return; }
  const c = e.target.closest('[data-img]');
  if(c && c.dataset.img) lightbox(`<img src="${esc(c.dataset.img)}" alt="">`);
});

function reveal(){
  const io = new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.1});
  document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
}

/* ---------- archive pages (maqolalar / video / sertifikatlar) ---------- */
async function archivePage(kind){
  const [p, davrlar, items] = await Promise.all([load('profile'), load('davrlar'), load(kind)]);
  renderShell(p);
  const render = {maqolalar:articleCard, videolar:videoCard, sertifikatlar:certCard}[kind];
  const params = new URLSearchParams(location.search);
  let davr = params.get('davr') || 'all', q = '';
  const chips = document.querySelector('#chips');
  chips.innerHTML = [['all','Barchasi'],...davrlar.map(d=>[d.id,d.nomi])].map(([id,t])=>`<button class="chip" data-d="${id}">${esc(t)}</button>`).join('');
  const grid = document.querySelector('#grid');
  const draw = ()=>{
    chips.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.d===davr));
    const list = sortDesc(items).filter(i=>(davr==='all'||i.davr===davr) && (!q || JSON.stringify(i).toLowerCase().includes(q)));
    grid.innerHTML = list.length ? list.map(i=>render(i,davrlar)).join('') : '<div class="empty">Hozircha materiallar yo\'q</div>';
    reveal();
  };
  chips.addEventListener('click',e=>{const b=e.target.closest('.chip'); if(!b) return; davr=b.dataset.d;
    history.replaceState(null,'',davr==='all'?location.pathname:`?davr=${davr}`); draw();});
  document.querySelector('#q')?.addEventListener('input',e=>{q=e.target.value.toLowerCase().trim(); draw();});
  draw();
}

/* ---------- career page ---------- */
async function careerPage(){
  const [p, davrlar, m, v, s] = await Promise.all([load('profile'),load('davrlar'),load('maqolalar'),load('videolar'),load('sertifikatlar')]);
  renderShell(p);
  const cnt = (arr,id)=>arr.filter(x=>x.davr===id).length;
  document.querySelector('#tl').innerHTML = davrlar.map(d=>`
    <div class="tl-item rv" id="${d.id}"><span class="tl-dot">${icon(d.ikon,'')}</span>
      <div class="card ${d.id==='hozirgi'?'hl':''}"><div class="years">${esc(d.yillar)}</div><h3>${esc(d.nomi)}</h3>
        <p style="color:#cfc8ba;font-size:14px;margin-bottom:6px"><b>${esc(d.lavozim)}</b></p><p>${esc(d.tavsif)}</p>
        ${d.yutuqlar?.length?`<ul>${d.yutuqlar.map(y=>`<li>${esc(y)}</li>`).join('')}</ul>`:''}
        <div class="counts"><a href="maqolalar.html?davr=${d.id}">Maqolalar (${cnt(m,d.id)})</a><a href="video.html?davr=${d.id}">Video (${cnt(v,d.id)})</a><a href="sertifikatlar.html?davr=${d.id}">Sertifikatlar (${cnt(s,d.id)})</a></div>
      </div></div>`).join('');
  reveal();
  if(location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

/* ---------- home ---------- */
async function homePage(){
  const [p, davrlar, m, v, s] = await Promise.all([load('profile'),load('davrlar'),load('maqolalar'),load('videolar'),load('sertifikatlar')]);
  renderShell(p);
  const $ = id => document.getElementById(id);
  $('h1').innerHTML = `${esc(p.hero.sarlavha1)}<br><span>${esc(p.hero.sarlavha2)}</span>`;
  $('lead').textContent = p.hero.matn;
  if(p.hero_rasm) $('art').innerHTML = `<img src="${esc(p.hero_rasm)}" alt="">`;
  $('career').innerHTML = davrlar.map(d=>`<div class="card rv ${d.id==='hozirgi'?'hl':''}">${icon(d.ikon)}<h3>${esc(d.nomi)}</h3><div class="years">${esc(d.yillar)}</div><p>${esc(d.tavsif)}</p><a class="more" href="faoliyat.html#${d.id}">Batafsil →</a></div>`).join('');
  $('bio').textContent = p.bio;
  $('checks').innerHTML = p.bio_bandlar.map(b=>`<li>${esc(b)}</li>`).join('');
  if(p.portret) $('portrait').innerHTML = `<img src="${esc(p.portret)}" alt="${esc(p.ism)}">`;
  else $('portrait').innerHTML = `<span class="ph">${esc(p.monogram)}</span>`;
  if(p.rezyume_pdf) $('cv').href = p.rezyume_pdf; else $('cv').style.display='none';
  const auto = {'auto:maqolalar':m.length,'auto:videolar':v.length,'auto:sertifikatlar':s.length};
  $('stats').innerHTML = p.statistika.map(x=>`<div class="stat rv">${icon(x.ikon,'')}<div><b>${auto[x.son]??esc(x.son)}</b><span>${esc(x.matn)}</span></div></div>`).join('');
  // articles with chips
  let davr='all'; const chips=$('achips');
  chips.innerHTML=[['all','Barchasi'],...davrlar.map(d=>[d.id,d.nomi])].map(([id,t])=>`<button class="chip" data-d="${id}">${esc(t)}</button>`).join('');
  const drawA=()=>{chips.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.d===davr));
    const l=sortDesc(m).filter(a=>davr==='all'||a.davr===davr).slice(0,3);
    $('articles').innerHTML=l.length?l.map(a=>articleCard(a,davrlar)).join(''):'<div class="empty">Hozircha maqolalar yo\'q</div>'; reveal();};
  chips.addEventListener('click',e=>{const b=e.target.closest('.chip'); if(b){davr=b.dataset.d; drawA();}}); drawA();
  const vl=sortDesc(v).slice(0,3); $('videos').innerHTML = vl.length?vl.map(x=>videoCard(x,davrlar)).join(''):'<div class="empty">Hozircha videolar yo\'q</div>';
  const cl=sortDesc(s,'yil').slice(0,4); $('certs').innerHTML = cl.length?cl.map(x=>certCard(x,davrlar)).join(''):'<div class="empty">Hozircha sertifikatlar yo\'q</div>';
  // contact form -> Telegram / email (statik sayt, server yo'q)
  $('cform').addEventListener('submit',e=>{e.preventDefault(); const f=new FormData(e.target);
    const body=`Ism: ${f.get('ism')}\nTelefon: ${f.get('tel')}\nMavzu: ${f.get('mavzu')}`;
    location.href=`mailto:${p.email}?subject=${encodeURIComponent('Saytdan murojaat: '+f.get('mavzu'))}&body=${encodeURIComponent(body)}`;});
  reveal();
}
