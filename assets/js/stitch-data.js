/* Stitch dizayni ustiga data/*.json ma'lumotlarini joylaydi.
 * Qoida: JSON massivi bo'sh bo'lsa — Stitch'dagi namuna kartochkalar qoladi;
 * yozuv bo'lsa — Stitch kartochkasi shablon sifatida klonlanib, to'ldiriladi.
 * Stitch'ning o'z skriptlari (filtr, lightbox, video almashtirish) shu skriptdan
 * KEYIN ishlaydi, shuning uchun yangi kartochkalarda ham ishlaydi. */
(function () {
  const ROOT = location.pathname.includes('/admin/') ? '../' : '';
  function load(name) {
    try {
      const x = new XMLHttpRequest();
      x.open('GET', ROOT + 'data/' + name + '.json?v=' + Date.now(), false);
      x.send();
      return x.status === 200 ? JSON.parse(x.responseText) : null;
    } catch (e) { return null; }
  }
  const D = {
    davrlar: load('davrlar') || [],
    maqolalar: load('maqolalar') || [],
    videolar: load('videolar') || [],
    sertifikatlar: load('sertifikatlar') || [],
    yangiliklar: load('yangiliklar') || [],
    qollanmalar: load('qollanmalar') || [],
  };
  if (window.PAGE === 'home') D.savollar = load('savollar') || [];
  const DAVR = Object.fromEntries(D.davrlar.map(d => [d.id, d]));
  const davrNomi = id => (DAVR[id] && DAVR[id].nomi) || id || '';
  const OY = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
  const sana = s => { if (!s) return ''; const [y, m, d] = s.split('-'); return d ? `${d} ${OY[+m - 1]}, ${y}` : m ? `${OY[+m - 1]}, ${y}` : y; };
  const yil = s => (s || '').slice(0, 4);
  const ytId = u => ((u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  const cover = v => v.muqova || (ytId(v.youtube) ? `https://i.ytimg.com/vi/${ytId(v.youtube)}/hqdefault.jpg` : '');
  const byDate = (a, b) => String(b.sana || b.yil || '').localeCompare(String(a.sana || a.yil || ''));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const escH = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const setText = (el, t) => { if (el) el.textContent = t; };
  const setImg = (img, src, alt) => { if (img && src) { img.src = src; if (alt) img.alt = alt; } };

  const TG_LINK = 'https://t.me/+998972303464';
  const isShort = v => v.turkum === 'shorts' || /\/shorts\//.test(v.youtube || '');

  // Tik (vertikal) rasmlar kesilmasin: to'liq ko'rsatiladi, orqasida o'sha rasmning xira foni
  document.addEventListener('load', e => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.closest('.news-card, .video-card, .muloqot-card') && !/^(player-img|featured-video-img)$/.test(im.id)) return;
    const box = im.parentElement, tall = im.naturalWidth / im.naturalHeight < 1.2;
    let bg = box.querySelector(':scope > .tall-bg');
    if (!tall) { if (bg) bg.remove(); im.style.objectFit = ''; return; }
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    if (!bg) { bg = document.createElement('div'); bg.className = 'tall-bg'; bg.setAttribute('aria-hidden', 'true'); box.prepend(bg); }
    bg.style.backgroundImage = `url("${im.currentSrc || im.src}")`;
    im.style.objectFit = 'contain'; if (getComputedStyle(im).position === 'static') im.style.position = 'relative';
  }, true);

  // Telefonda doimiy tugmalar: qo'ng'iroq va Telegram
  (function callBar() {
    const tel = $('a[href^="tel:"]'); if (!tel) return;
    const bar = document.createElement('div');
    bar.id = 'call-bar';
    bar.className = 'lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 px-4 pt-3 bg-surface border-t border-border-subtle';
    const c = 'inline-flex items-center justify-center gap-2 h-12 rounded border border-border-gold font-label text-label-lg';
    bar.innerHTML = `<a href="${tel.getAttribute('href')}" class="${c} text-primary bg-surface-card"><span class="material-symbols-outlined" aria-hidden="true">call</span><span>Qo'ng'iroq</span></a>
      <a href="${TG_LINK}" target="_blank" rel="noopener" class="${c} bg-primary text-on-primary"><span class="material-symbols-outlined" aria-hidden="true">send</span><span>Telegram</span></a>`;
    document.body.appendChild(bar); document.body.classList.add('has-call-bar');
  })();

  /** Konteynerdagi shablon kartochkalarni ma'lumot bilan almashtiradi */
  function fill(container, selector, items, filler, limit) {
    if (!container || !items.length) return false;
    const tpl = $(selector, container);
    if (!tpl) return false;
    $$(selector, container).forEach(n => n.remove());
    const anchor = container.querySelector(':scope > :not(' + selector + ')');
    items.slice(0, limit || items.length).forEach((it, i) => {
      const n = tpl.cloneNode(true);
      n.classList.remove('hidden');
      filler(n, it, i);
      anchor ? container.insertBefore(n, anchor) : container.appendChild(n);
    });
    return true;
  }

  const maqolalar = D.maqolalar.slice().sort(byDate);
  // Shaxsiy video murojaat umumiy video ro'yxatida emas, "Men haqimda" bo'limidagi portretda ochiladi
  const videolar = D.videolar.filter(v => v.id !== 'video-murojaat').sort(byDate);
  const sertifikatlar = D.sertifikatlar.slice().sort(byDate);

  function articleFill(n, a) {
    n.setAttribute('data-category', a.davr); n.setAttribute('data-period', a.davr);
    setImg($('img', n), a.rasm, a.sarlavha);
    if (!a.rasm && $('img', n)) $('img', n).style.opacity = '.25';
    const spans = $$('span[data-design-text-token]', n);
    setText(spans[0], davrNomi(a.davr)); setText(spans[1], sana(a.sana));
    setText($('h2, h3', n), a.sarlavha); setText($('p', n), a.qisqa);
    if (a.manba && $('p', n)) {
      const m = document.createElement('span');
      m.className = 'font-label text-label-md text-primary/80 flex items-center gap-1.5';
      m.innerHTML = '<span class="material-symbols-outlined" style="font-size:16px">menu_book</span>';
      m.appendChild(document.createTextNode(a.manba));
      $('p', n).before(m);
    }
    const lnk = $('a', n); if (lnk && a.fayl && !a.havola) { const s = $('span', lnk); if (s) s.textContent = "PDF o'qish →"; }
    const link = $('a', n); const url = a.havola || a.fayl;
    if (link) { link.href = url || '#'; if (url) { link.target = '_blank'; link.rel = 'noopener'; } }
  }

  // Video turkumlari (davrdan tashqari, mazmun bo'yicha)
  const TURKUM = { muloqot: "Ochiq muloqot", seminar: "Seminar va brifing", shorts: "Shorts", murojaat: "Video murojaat", arxiv: "Arxiv" };

  function videoAttrs(n, v) {
    const dvr = DAVR[v.davr];
    n.setAttribute('data-period', v.davr);
    n.setAttribute('data-turkum', v.turkum || '');
    ['data-src', 'data-video-src'].forEach(k => n.hasAttribute(k) && n.setAttribute(k, cover(v)));
    n.setAttribute('data-cat', `${davrNomi(v.davr)} · ${yil(v.sana)}`);
    n.setAttribute('data-dur', v.davomiylik || ''); n.setAttribute('data-video-duration', v.davomiylik || '');
    n.setAttribute('data-title', v.sarlavha); n.setAttribute('data-video-title', v.sarlavha);
    n.setAttribute('data-desc', v.tavsif || v.manba || ''); n.setAttribute('data-video-desc', v.tavsif || v.manba || '');
    n.setAttribute('data-play', v.youtube || v.fayl || '');
    setImg($('img', n), cover(v), v.sarlavha);
    if ($('img', n) && /oardefault|shorts/.test(cover(v) + v.youtube)) $('img', n).style.objectPosition = '50% 18%';
    const lab = $$('span[data-design-text-token]', n);
    // [0]=davomiylik, [1]=davr
    setText(lab[0], v.davomiylik || ''); setText(lab[1], TURKUM[v.turkum] || (dvr ? dvr.nomi : v.davr));
    setText($('h3, h4', n), v.sarlavha); setText($('p', n), v.tavsif || v.manba || '');
  }

  function setFeatured(v, ids) {
    setImg(document.getElementById(ids.img), cover(v), v.sarlavha);
    setText(document.getElementById(ids.title), v.sarlavha);
    setText(document.getElementById(ids.desc), v.tavsif || v.manba || '');
    setText(document.getElementById(ids.dur), v.davomiylik || '');
    if (ids.cat) setText(document.getElementById(ids.cat), `${davrNomi(v.davr)} · ${yil(v.sana)}`);
    const im = document.getElementById(ids.img);
    if (im) im.style.objectPosition = /oardefault|shorts/.test(cover(v) + v.youtube) ? '50% 18%' : '';
    // Stitch'dagi to'qima statistika o'rniga haqiqiy ma'lumot
    $$('span').filter(s => /ko'rish$|^HD 1080p$|^Manba:|^(YouTube|Video fayl)$/.test(s.textContent.trim())).forEach(s => {
      if (/ko'rish$|^Manba:/.test(s.textContent.trim())) s.textContent = v.manba ? 'Manba: ' + v.manba : '';
      else s.textContent = v.youtube ? 'YouTube' : 'Video fayl';
    });
    window.__currentVideo = v.youtube || v.fayl || '';
  }

  const ICON = { xalqaro: 'military_tech', mukofot: 'workspace_premium', malaka: 'verified', til: 'translate' };
  const TURI = { mukofot: 'Davlat mukofotlari', til: 'Til sertifikatlari', malaka: 'Malaka oshirish', xalqaro: 'Xalqaro' };
  const dmy = s => { if (!s) return ''; const [y, m, d] = s.split('-'); return d ? `${d}.${m}.${y}` : m ? `${m}.${y}` : y; };
  const certDate = c => dmy(c.sana) || c.yil || '';
  // Sertifikat kartasiga guvohnoma rasmini qo'shish
  function certThumb(n, c) {
    const inner = n.firstElementChild || n;
    const old = $('.cert-thumb', n); if (old) old.remove();
    if (!c.rasm) return;
    const box = document.createElement('div');
    box.className = 'cert-thumb w-full aspect-[4/3] rounded-sm overflow-hidden bg-surface border border-border-subtle mb-1';
    box.innerHTML = `<img src="${c.rasm}" alt="" loading="lazy" class="w-full h-full object-contain">`;
    inner.prepend(box);
  }
  function certFill(n, c) {
    n.setAttribute('data-type', c.turi || 'malaka');
    n.setAttribute('data-title', c.sarlavha); n.setAttribute('data-issuer', c.beruvchi || '');
    n.setAttribute('data-year', certDate(c)); n.setAttribute('data-code', c.raqam || '—');
    n.setAttribute('data-img', c.rasm || '');
    const icon = $('.material-symbols-outlined', n); if (icon) icon.textContent = ICON[c.turi] || 'verified';
    setText($$('span[data-design-text-token]', n)[0], certDate(c));
    setText($('h2, h3', n), c.sarlavha); setText($('p', n), c.beruvchi || '');
    certThumb(n, c);
  }

  function careerFill(n, d) {
    $('.material-symbols-outlined', n).textContent = d.ikon || 'work';
    setText($('span[data-design-text-token="label-sm"]', n), d.yillar);
    setText($('h3', n), d.nomi); setText($('header p', n), d.lavozim);
    setText($('p[data-design-text-token="body-md"]', n), d.tavsif);
    const a = $('footer a', n); if (a) a.href = 'faoliyat.html#' + d.id;
  }

  const page = window.PAGE;

  // Mobil menyu: Stitch sarlavhasida xl dan kichik ekranlarda menyu yo'q edi
  (function mobileMenu() {
    const nav = $('header nav'); const right = nav && nav.parentElement.lastElementChild;
    if (!nav || !right || $('#mobile-menu-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'mobile-menu-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Menyu');
    btn.className = 'xl:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-border-gold text-primary shrink-0';
    btn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    right.appendChild(btn);
    const panel = document.createElement('div');
    panel.id = 'mobile-menu';
    panel.className = 'xl:hidden hidden absolute left-0 right-0 top-full bg-surface border-b border-border-subtle shadow-2xl';
    const links = $$('a', nav).map(a => `<a href="${a.getAttribute('href')}" class="block px-6 py-4 border-t border-border-subtle font-label text-label-lg ${a.classList.contains('border-primary') ? 'text-primary' : 'text-on-surface'}">${a.textContent.trim()}</a>`).join('');
    const tel = $('a[href^="tel:"]');
    panel.innerHTML = links + (tel ? `<a href="${tel.getAttribute('href')}" class="flex items-center gap-2 px-6 py-4 border-t border-border-subtle font-label text-label-lg text-primary"><span class="material-symbols-outlined">call</span>${tel.textContent.trim()}</a>` : '');
    const header = $('header'); header.classList.add('relative'); header.appendChild(panel);
    btn.addEventListener('click', () => {
      const open = panel.classList.toggle('hidden') === false;
      btn.firstElementChild.textContent = open ? 'close' : 'menu';
    });
    panel.addEventListener('click', e => { if (e.target.closest('a')) { panel.classList.add('hidden'); btn.firstElementChild.textContent = 'menu'; } });
  })();

  // Davr filtr tablarini davrlar.json ga moslash (Stitch'dagi qattiq yozilgan tablar o'rniga)
  if (D.davrlar.length) {
    const groups = {};
    $$('button[data-period], button[data-filter]').forEach(b => {
      if (b.closest('article') || b.classList.contains('video-card') || b.classList.contains('video-thumb-btn')) return;
      const key = b.className.split(' ')[0];
      (groups[key] = groups[key] || []).push(b);
    });
    Object.values(groups).forEach(btns => {
      const attr = btns[0].hasAttribute('data-period') ? 'data-period' : 'data-filter';
      const rest = btns.filter(b => b.getAttribute(attr) !== 'all');
      rest.forEach((b, i) => {
        const d = D.davrlar[i];
        if (!d) { b.classList.add('hidden'); return; }
        b.setAttribute(attr, d.id);
        const lab = $('span', b) || b; lab.textContent = d.nomi;
      });
      // tab yetishmasa — oxirgisini klonlab qo'shamiz
      for (let i = rest.length; i < D.davrlar.length; i++) {
        const c = rest[rest.length - 1].cloneNode(true); const d = D.davrlar[i];
        c.classList.remove('hidden'); c.setAttribute(attr, d.id); ($('span', c) || c).textContent = d.nomi;
        rest[rest.length - 1].after(c);
      }
    });
  }

  // Yozuvi yo'q davrlarning filtri ko'rsatilmaydi (bosilganda bo'sh sahifa chiqmasin)
  const TAB_DATA = { home: maqolalar, maqolalar, video: videolar }[page];
  if (TAB_DATA && TAB_DATA.length) {
    const has = new Set(TAB_DATA.map(x => x.davr));
    const tabs = $$('.archive-tab, .video-tab, .article-filter-btn');
    tabs.forEach(b => { const k = b.getAttribute('data-period') || b.getAttribute('data-filter'); if (k !== 'all' && !has.has(k)) b.classList.add('hidden'); });
    if (has.size < 2) tabs.forEach(b => b.classList.add('hidden')); // bitta davr — filtr kerak emas
  }

  if (page === 'home') {
    const career = $('#faoliyat .grid');
    if (career && D.davrlar.length) {
      const cards = $$('article', career);
      D.davrlar.slice(0, cards.length).forEach((d, i) => careerFill(cards[i], d));
    }
    fill($('#maqolalar .grid'), '.article-card', maqolalar, articleFill, 3);
    const guideRow = $('#qollanmalar .guide-row');
    if (guideRow && D.qollanmalar.length) guideRow.innerHTML = D.qollanmalar.slice().sort(byDate).slice(0, 5).map(g => `<a href="${g.pdf || 'qollanmalar.html'}"${g.pdf ? ' target="_blank" rel="noopener"' : ''} class="guide-mini group bg-surface-card border border-border-subtle hover:border-border-gold rounded overflow-hidden flex flex-col transition-colors duration-state-change">
        <span class="bg-surface-alt flex items-center justify-center p-4 h-72"><img src="${g.muqova}" alt="${escH(g.sarlavha)}" loading="lazy" class="max-h-full max-w-full object-contain shadow-lg group-hover:scale-[1.03] transition-transform duration-surface-enter"></span>
        <span class="p-5 flex flex-col gap-3 flex-1">
          <span class="font-label text-label-sm text-primary uppercase">${escH(g.turi || '')}</span>
          <span class="guide-mini-title font-title text-title-md text-on-surface">${escH(g.sarlavha)}</span>
          <span class="mt-auto pt-2 font-label text-label-md text-primary">PDF o'qish →</span>
        </span>
      </a>`).join('');
    else $('#qollanmalar')?.classList.add('hidden');
    if (videolar.length) {
      setFeatured(videolar[0], { img: 'featured-video-img', title: 'featured-video-title', desc: 'featured-video-desc', dur: 'featured-video-duration' });
      const thumbs = $('#video .lg\\:col-span-4');
      if (videolar.length > 1) fill(thumbs, '.video-thumb-btn', videolar.slice(1), videoAttrs, 3);
      else if (thumbs) { // bitta video — namunaviy kichik kartalarni yashirib, asosiy videoni kengaytiramiz
        thumbs.classList.add('hidden');
        const feat = thumbs.previousElementSibling;
        if (feat) { feat.classList.remove('lg:col-span-8'); feat.classList.add('lg:col-span-10', 'lg:col-start-2'); }
      }
    }
    const certGrid = $('#sertifikatlar .grid');
    if (certGrid && sertifikatlar.length) fill(certGrid, 'article', sertifikatlar, (n, c) => {
      $('.material-symbols-outlined', n).textContent = ICON[c.turi] || 'verified';
      setText($('span[data-design-text-token="label-sm"]', n), certDate(c));
      setText($('h3', n), c.sarlavha); setText($('p', n), c.beruvchi);
      certThumb(n, c);
      if (c.rasm) { n.style.cursor = 'pointer'; n.addEventListener('click', () => { location.href = 'sertifikatlar.html'; }); }
    }, 12);
    if (certGrid) { // strelkalar qatorni suradi
      certGrid.classList.add('cert-row');
      [['Oldingi sertifikat', -1], ['Keyingi sertifikat', 1]].forEach(([l, k]) => {
        const b = $(`#sertifikatlar button[aria-label="${l}"]`), card = $('article', certGrid);
        if (b && card) b.addEventListener('click', () => certGrid.scrollBy({ left: k * (card.offsetWidth + 16), behavior: 'smooth' }));
      });
    }
  }

  if (page === 'maqolalar') {
    if (fill($('#articles-grid'), '.archive-card', maqolalar, articleFill)) {
      const info = $('nav[aria-label="Sahifalash"]');
      if (info) info.innerHTML = `<span class="font-body text-body-sm text-on-surface-muted tabular-nums">Jami ${maqolalar.length} ta maqola</span>`;
    }
  }

  if (page === 'video' && videolar.length) {
    setFeatured(videolar[0], { img: 'player-img', title: 'player-title', desc: 'player-desc', dur: 'player-duration', cat: 'player-cat' });
    fill($$('section .grid').find(g => $('.video-card', g)), '.video-card', videolar, videoAttrs);
    // Turkum filtri (davr tablari ostida)
    const firstTab = $('.video-tab');
    const used = Object.keys(TURKUM).filter(k => videolar.some(v => v.turkum === k));
    if (firstTab && used.length) {
      const row = document.createElement('div');
      row.className = firstTab.parentElement.className;
      const off = 'px-4 py-2 rounded bg-surface-card text-on-surface-muted border border-border-subtle hover:border-border-gold hover:text-on-surface transition-colors duration-state-change';
      row.innerHTML = '<span class="font-label text-label-sm text-primary uppercase mr-2">Turkum:</span>' +
        [['all', 'Barchasi'], ...used.map(k => [k, TURKUM[k]])].map(([k, t]) =>
          `<button type="button" data-turkum-tab="${k}" aria-pressed="${k === 'all'}" class="turkum-tab ${off}"><span class="font-label text-label-md">${t}</span></button>`).join('');
      firstTab.parentElement.after(row);
    }
  }

  // Bosh sahifa: turkum bo'limlari ("Ochiq muloqot", "Seminar va brifing")
  const SECTIONS = [
    { turkum: 'muloqot', id: 'muloqot', title: 'Tadbirkorlar bilan ochiq muloqot',
      text: 'Tumanlarda tadbirkorlar bilan bevosita uchrashuvlar: muammolar joyida tinglanadi, murojaatlar qabul qilinadi.', btn: 'Barcha uchrashuvlar' },
    { turkum: 'seminar', id: 'seminar', title: 'Seminar va brifinglar',
      text: "O'quv seminarlari, hisobot brifinglari va ommaviy axborot vositalari uchun chiqishlar.", btn: 'Barcha seminar va brifinglar' },
  ];
  let anchorSec = document.getElementById('video');
  const shorts = videolar.filter(isShort);
  if (page === 'home' && anchorSec && shorts.length) {
    const sec = document.createElement('section');
    sec.id = 'shorts';
    sec.className = 'bg-surface-alt py-20 lg:py-24 border-b border-border-subtle';
    sec.innerHTML = `<div class="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="flex flex-col gap-2 max-w-3xl">
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">Qisqa videolar</h2>
          <p class="font-body text-body-md text-on-surface-muted">Yangi qonunlar va tadbirkor huquqlari — ikki daqiqada, sodda tilda.</p>
        </div>
        <a href="video.html?turkum=shorts" class="inline-flex items-center justify-center gap-2 px-6 py-3 text-primary rounded border border-border-gold hover:bg-primary-container transition-colors shrink-0"><span class="font-label text-label-lg">Barcha qisqa videolar →</span></a>
      </div>
      <div class="shorts-row">${shorts.slice(0, 10).map(v => `
        <button type="button" data-play="${v.youtube || v.fayl}" class="short-card group text-left rounded overflow-hidden border border-border-subtle hover:border-border-gold bg-surface-card">
          <img src="${cover(v)}" alt="" loading="lazy">
          <span class="short-play"><span class="material-symbols-outlined" aria-hidden="true">play_arrow</span></span>
          <span class="short-cap"><span class="font-label text-label-sm text-primary tabular-nums">${v.davomiylik || ''}</span><span class="font-title text-title-md text-on-surface">${v.sarlavha}</span></span>
        </button>`).join('')}</div></div>`;
    anchorSec.after(sec);
    anchorSec = sec;
  }
  if (page === 'home' && anchorSec) SECTIONS.forEach((S, si) => {
    const list = videolar.filter(v => v.turkum === S.turkum);
    if (!list.length) return;
    const sec = document.createElement('section');
    sec.id = S.id;
    sec.className = (si % 2 ? 'bg-surface-alt' : 'bg-surface') + ' py-20 lg:py-24 border-b border-border-subtle';
    sec.innerHTML = `
      <div class="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="flex flex-col gap-2 max-w-3xl">
            <span class="font-label text-label-sm text-primary uppercase">Biznes ombudsman · Andijon viloyati</span>
            <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">${S.title}</h2>
            <p class="font-body text-body-md text-on-surface-muted">${S.text}</p>
          </div>
          <a href="video.html?turkum=${S.turkum}" class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-primary rounded border border-border-gold hover:bg-primary-container hover:text-primary-hover transition-colors duration-state-change shrink-0">
            <span class="font-label text-label-lg">${S.btn} →</span></a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          ${list.slice(0, 4).map(v => `
          <button type="button" data-play="${v.youtube || v.fayl}" class="muloqot-card text-left bg-surface-card border border-border-subtle hover:border-border-gold rounded overflow-hidden flex flex-col transition-colors duration-state-change group">
            <div class="relative aspect-video w-full overflow-hidden">
              <img src="${cover(v)}" alt="" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter">
              <span class="absolute inset-0 flex items-center justify-center"><span class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center"><span class="material-symbols-outlined">play_arrow</span></span></span>
              <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-surface text-primary border border-border-subtle font-label text-label-sm tabular-nums">${v.davomiylik || ''}</span>
            </div>
            <div class="p-5 flex flex-col gap-2 flex-1">
              <span class="font-label text-label-sm text-primary uppercase">${sana(v.sana)}</span>
              <h3 class="font-title text-title-md text-on-surface">${v.sarlavha}</h3>
            </div>
          </button>`).join('')}
        </div>
      </div>`;
    anchorSec.after(sec);
    anchorSec = sec;
  });

  if (page === 'sertifikatlar' && sertifikatlar.length) {
    fill($$('section .grid').find(g => $('.cert-card', g)), '.cert-card', sertifikatlar, certFill);
    // turkum tablarini haqiqiy turlarga moslash
    const tabs = $$('.cert-tab').filter(b => b.getAttribute('data-type') !== 'all');
    const used = Object.keys(TURI).filter(k => sertifikatlar.some(c => c.turi === k));
    used.forEach((k, i) => {
      let b = tabs[i];
      if (!b) { b = tabs[tabs.length - 1].cloneNode(true); tabs[tabs.length - 1].after(b); tabs.push(b); }
      b.classList.remove('hidden'); b.setAttribute('data-type', k); ($('span', b) || b).textContent = TURI[k];
    });
    tabs.slice(used.length).forEach(b => b.classList.add('hidden'));
  }

  if (page === 'faoliyat') {
    const cnt = (arr, id) => arr.filter(x => x.davr === id).length;
    const tl = $('#timeline');
    if (tl) tl.innerHTML = D.davrlar.map(d => `
      <li id="${d.id}" class="ml-10 scroll-mt-28">
        <span class="absolute -left-5 flex w-10 h-10 rounded-full ${d.id === 'hozirgi' ? 'bg-primary text-on-primary' : 'bg-surface-card text-primary'} border border-border-gold items-center justify-center">
          <span class="material-symbols-outlined text-title-md">${d.ikon || 'work'}</span></span>
        <article class="bg-surface-card border ${d.id === 'hozirgi' ? 'border-border-gold' : 'border-border-subtle'} rounded p-6 lg:p-8 flex flex-col gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-title text-title-lg text-on-surface">${d.nomi}</h2>
            <span class="font-label text-label-sm text-primary uppercase tabular-nums">${d.yillar}</span>
          </div>
          <p class="font-body text-body-sm text-primary">${d.lavozim}</p>
          <p class="font-body text-body-md text-on-surface-muted">${d.tavsif}</p>
          ${(d.yutuqlar || []).length ? `<ul class="flex flex-col gap-2">${d.yutuqlar.map(y => `<li class="flex items-start gap-3"><span class="material-symbols-outlined text-primary text-title-md shrink-0">check_circle</span><span class="font-body text-body-md text-on-surface">${y}</span></li>`).join('')}</ul>` : ''}
          <div class="flex flex-wrap gap-2 pt-2 border-t border-border-subtle empty:hidden">
            ${[['maqolalar', 'Maqolalar', D.maqolalar], ['video', 'Video', videolar], ['sertifikatlar', 'Sertifikatlar', D.sertifikatlar]].filter(([, , l]) => cnt(l, d.id)).map(([u, t, l]) =>
              `<a href="${u}.html?davr=${d.id}" class="px-4 py-2 rounded bg-surface text-on-surface-muted border border-border-subtle hover:border-border-gold hover:text-primary font-label text-label-md">${t} (${cnt(l, d.id)})</a>`).join('')}
          </div>
        </article>
      </li>`).join('');
    // menyuda Faoliyat faol bo'lsin
    $$('header nav a').forEach(a => {
      const on = a.getAttribute('href') === 'faoliyat.html';
      ['text-on-surface', 'border-b-2', 'border-primary'].forEach(c => a.classList.toggle(c, on));
      a.classList.toggle('text-on-surface-muted', !on);
    });
  }


  // ===== YANGILIKLAR (Telegram kanaldan, tools/telegram_sync.py) =====
  const newsDate = iso => { const d = new Date(iso); return isNaN(d) ? '' : `${String(d.getDate()).padStart(2, '0')} ${OY[d.getMonth()]}, ${d.getFullYear()}`; };
  const excerpt = (t, n) => { const b = String(t || '').replace(/\s+/g, ' ').trim(); return b.length > n ? b.slice(0, n).replace(/\s\S*$/, '') + '…' : b; };
  function newsCard(x) {
    const tb = x.sarlavha.replace(/…$/, ''), ti = (x.matn || '').indexOf(tb);
    const body = ti > -1 && ti < 12 ? x.matn.slice(ti + tb.length).replace(/^[\s.:!—-]+/, '') : x.matn;
    const media = x.rasm
      ? `<img src="${x.rasm}" alt="" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter">`
      : `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface-alt to-surface"><span class="material-symbols-outlined text-primary" style="font-size:44px">article</span></div>`;
    return `<a href="${x.havola}" target="_blank" rel="noopener" class="news-card group bg-surface-card border border-border-subtle hover:border-border-gold rounded overflow-hidden flex flex-col h-full transition-colors duration-state-change">
      <div class="relative aspect-video w-full overflow-hidden bg-surface-alt">${media}
        ${x.video ? `<span class="absolute inset-0 flex items-center justify-center"><span class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center"><span class="material-symbols-outlined">play_arrow</span></span></span>${x.davomiylik ? `<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-surface text-primary border border-border-subtle font-label text-label-sm">${escH(x.davomiylik)}</span>` : ''}` : ''}
        ${x.rasmlar_soni > 1 ? `<span class="absolute top-2 right-2 px-2 py-0.5 rounded-sm bg-surface/90 text-primary font-label text-label-sm flex items-center gap-1"><span class="material-symbols-outlined" style="font-size:14px">photo_library</span>${x.rasmlar_soni}</span>` : ''}
      </div>
      <div class="p-6 flex flex-col gap-3 flex-1">
        <span class="font-label text-label-sm text-primary uppercase">${newsDate(x.sana)}</span>
        <h3 class="font-title text-title-md text-on-surface">${escH(x.sarlavha)}</h3>
        ${body ? `<p class="font-body text-body-sm text-on-surface-muted">${escH(excerpt(body, 170))}</p>` : ''}
        <span class="mt-auto pt-2 inline-flex items-center gap-1 text-primary font-label text-label-md">Telegramda o'qish →</span>
      </div>
    </a>`;
  }
  const yangiliklar = D.yangiliklar.slice().sort((a, b) => String(b.sana).localeCompare(String(a.sana)));

  if (page === 'yangiliklar') {
    const grid = $('#news-grid'), more = $('#news-more'), q = $('#news-search');
    let shown = 12;
    const draw = () => {
      const term = (q && q.value || '').toLowerCase().trim();
      const list = yangiliklar.filter(x => !term || (x.sarlavha + ' ' + x.matn).toLowerCase().includes(term));
      grid.innerHTML = list.slice(0, shown).map(newsCard).join('') ||
        '<p class="font-body text-body-md text-on-surface-muted col-span-full text-center py-10">Hech narsa topilmadi</p>';
      if (more) more.classList.toggle('hidden', list.length <= shown);
    };
    if (more) more.addEventListener('click', () => { shown += 12; draw(); });
    if (q) q.addEventListener('input', () => { shown = 12; draw(); });
    draw();
  }

  if (page === 'home' && yangiliklar.length) {
    const before = document.getElementById('maqolalar');
    if (before) {
      const sec = document.createElement('section');
      sec.id = 'yangiliklar';
      sec.className = 'bg-surface-alt py-20 lg:py-24 border-b border-border-subtle';
      sec.innerHTML = `<div class="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="flex flex-col gap-2 max-w-3xl">
            <span class="font-label text-label-sm text-primary uppercase">Biznes ombudsman · Andijon viloyati</span>
            <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">So'nggi yangiliklar</h2>
            <p class="font-body text-body-md text-on-surface-muted">Shu'baning faoliyati va tadbirkorlar uchun muhim yangiliklar — rasmiy Telegram kanaldan.</p>
          </div>
          <a href="yangiliklar.html" class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-primary rounded border border-border-gold hover:bg-primary-container transition-colors shrink-0"><span class="font-label text-label-lg">Barcha yangiliklar (${yangiliklar.length}) →</span></a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">${yangiliklar.slice(0, 3).map(newsCard).join('')}</div>
      </div>`;
      before.before(sec);
    }
  }

  // ===== QO'LLANMALAR (bukletlar, data/qollanmalar.json) =====
  if (page === 'qollanmalar') {
    const grid = $('#guide-grid');
    const list = D.qollanmalar.slice().sort(byDate);
    // Bukletlar sahifama-sahifa rasm bo'lib, ko'p betli qo'llanmalar (sahifalar bo'sh) PDF bo'lib ochiladi
    const opener = (g, i, cls, inner, label) => (g.sahifalar || []).length || !g.pdf
      ? `<button type="button" data-guide="${i}" class="guide-open ${cls}"${label}>${inner}</button>`
      : `<a href="${g.pdf}" target="_blank" rel="noopener" class="${cls}"${label}>${inner}</a>`;
    grid.innerHTML = list.map((g, i) => `<article class="guide-card bg-surface-card border border-border-subtle hover:border-border-gold rounded overflow-hidden grid grid-cols-1 sm:grid-cols-[220px_1fr] transition-colors duration-state-change">
        ${opener(g, i, 'relative bg-surface-alt flex items-center justify-center p-4 h-80 sm:h-full group', `
          <img src="${g.muqova}" alt="${escH(g.sarlavha)}" loading="lazy" class="max-h-72 sm:max-h-[340px] w-auto object-contain shadow-lg group-hover:scale-[1.03] transition-transform duration-surface-enter">
          <span class="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">${escH(g.turi || '')}</span>
        `, ' aria-label="Ko\'rish"')}
        <div class="p-6 lg:p-8 flex flex-col gap-4">
          <span class="font-label text-label-sm text-primary uppercase">${escH(davrNomi(g.davr))} · ${escH(yil(g.sana))}</span>
          <h3 class="font-title text-title-lg text-on-surface">${escH(g.sarlavha)}</h3>
          <p class="font-body text-body-md text-on-surface-muted">${escH(g.tavsif)}</p>
          ${g.asos ? `<p class="font-body text-body-sm text-on-surface-muted border-l-2 border-border-gold pl-3"><span class="text-primary">Huquqiy asos:</span> ${escH(g.asos)}</p>` : ''}
          <div class="flex flex-wrap gap-x-5 gap-y-1 font-label text-label-md text-on-surface-muted">
            <span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-primary" style="font-size:18px">edit_note</span>Tayyorlovchi: A. Abduraxmanov</span>
            ${g.adadi ? `<span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-primary" style="font-size:18px">print</span>Adadi: ${escH(g.adadi)}</span>` : ''}
            ${g.hajmi ? `<span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-primary" style="font-size:18px">menu_book</span>Hajmi: ${escH(g.hajmi)}</span>` : ''}
          </div>
          <div class="mt-auto pt-2 flex flex-wrap gap-3">
            ${opener(g, i, 'inline-flex items-center gap-2 px-5 py-3 rounded bg-primary text-on-primary hover:opacity-90 transition-opacity font-label text-label-lg', `<span class="material-symbols-outlined">visibility</span>Ko'rish`, '')}
            ${g.pdf ? `<a href="${g.pdf}" download class="inline-flex items-center gap-2 px-5 py-3 rounded border border-border-gold text-primary hover:bg-primary-container transition-colors font-label text-label-lg"><span class="material-symbols-outlined">download</span>PDF yuklab olish</a>` : ''}
          </div>
        </div>
      </article>`).join('') ||
      '<p class="font-body text-body-md text-on-surface-muted text-center py-10">Hozircha qo\'llanmalar yo\'q</p>';
    // Ko'rish oynasi — buklet sahifalari rasm sifatida
    const box = document.createElement('div');
    box.className = 'hidden fixed inset-0 z-[60] bg-surface/95 overflow-y-auto';
    box.innerHTML = `<div class="max-w-6xl mx-auto px-4 py-16 flex flex-col gap-6">
        <button type="button" class="guide-close fixed top-4 right-4 w-11 h-11 rounded-full bg-surface-card border border-border-gold text-primary flex items-center justify-center" aria-label="Yopish"><span class="material-symbols-outlined">close</span></button>
        <h3 class="guide-title font-title text-title-lg text-on-surface pr-12"></h3>
        <div class="guide-pages flex flex-col gap-6"></div>
      </div>`;
    document.body.appendChild(box);
    const close = () => { box.classList.add('hidden'); document.documentElement.style.overflow = ''; };
    box.addEventListener('click', e => { if (e.target === box || e.target.closest('.guide-close')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    $$('.guide-open', grid).forEach(b => b.addEventListener('click', () => {
      const g = list[+b.dataset.guide];
      $('.guide-title', box).textContent = g.sarlavha;
      $('.guide-pages', box).innerHTML = (g.sahifalar || []).map((s, k) =>
        `<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${k + 1}" class="w-full h-auto rounded border border-border-subtle bg-white"></a>`).join('');
      box.classList.remove('hidden'); box.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
    }));
  }

  // Sahifaga mos menyu bandini faol qilish (faoliyat, yangiliklar — Stitch'da yo'q sahifalar)
  const ACTIVE = { faoliyat: 'faoliyat.html', yangiliklar: 'yangiliklar.html', qollanmalar: 'qollanmalar.html' }[page];
  if (ACTIVE) $$('header nav a').forEach(a => {
    const on = a.getAttribute('href') === ACTIVE;
    ['text-on-surface', 'border-b-2', 'border-primary'].forEach(c => a.classList.toggle(c, on));
    a.classList.toggle('text-on-surface-muted', !on);
  });

  // Savol-javob (data/savollar.json): matnlar faylning o'zida 4 tilda, i18n lug'atidan o'tmaydi
  const faq = document.getElementById('savol-javob');
  if (faq) {
    let til = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'uz';
    if (!['uz', 'ru', 'en', 'tr'].includes(til)) til = 'uz';
    const HUJJAT = { uz: (h, b) => `${h}, ${b}-band`, ru: (h, b) => `${h.replace('PF', 'УП')}, п. ${b}`, en: (h, b) => `Decree ${h}, para. ${b}`, tr: (h, b) => `${h} sayılı Kararname, md. ${b}` }[til];
    const n = new Date(), bugun = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    const list = D.savollar.filter(x => !x.oxirgi_kun || x.oxirgi_kun >= bugun); // muddati o'tgan savol o'zi yashirinadi
    if (!list.length) faq.remove();
    else $('.faq-list', faq).innerHTML = list.map(x => `
      <details id="savol-${x.id}" class="faq no-i18n bg-surface-card border border-border-subtle rounded">
        <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer"><h3 class="font-title text-title-md text-on-surface">${escH(x.savol[til])}</h3>
          <span class="material-symbols-outlined text-primary shrink-0" aria-hidden="true">expand_more</span></summary>
        <div class="px-5 pb-5 flex flex-col gap-3 font-body text-body-md text-on-surface-muted">
          ${x.javob[til].map(p => Array.isArray(p) ? `<ul class="list-disc pl-5 flex flex-col gap-1">${p.map(i => `<li>${escH(i)}</li>`).join('')}</ul>` : `<p>${escH(p)}</p>`).join('')}
          <p class="text-body-sm">${x.asos.map(a => `<a href="${a.havola}" target="_blank" rel="noopener" class="text-primary hover:text-primary-hover underline underline-offset-4">${escH(HUJJAT(a.hujjat, a.band))}</a>`).join(' · ')}</p>
        </div>
      </details>`).join('');
  }

  if (page === 'home') ['#faoliyat', '#yangiliklar', '#maqolalar', '#muloqot', '#seminar', '#sertifikatlar'].forEach(id => {
    const g = $(id + ' .grid'); if (g) g.classList.add('m-scroll');
  });

  /* ---- Stitch skriptlaridan keyin ishlaydi ---- */
  window.stitchAfter = function () {
    // ?davr=sud -> tegishli tabni bosish
    const davr = new URLSearchParams(location.search).get('davr');
    if (davr && !(TAB_DATA && !TAB_DATA.some(x => x.davr === davr))) {
      const tab = $(`button[data-period="${davr}"]`) || $(`button[data-filter="${davr}"]`);
      if (tab) tab.click();
      else $$('.cert-card').forEach(c => { const it = D.sertifikatlar.find(s => s.sarlavha === c.getAttribute('data-title')); if (it && it.davr !== davr) c.classList.add('hidden'); });
    }
    // Video: play tugmasi haqiqiy videoni ochadi
    const modal = document.createElement('div');
    modal.className = 'hidden fixed inset-0 z-[60] bg-surface/95 flex items-center justify-center p-6';
    modal.innerHTML = '<div class="vwrap w-full max-w-5xl relative"><button type="button" aria-label="Yopish" class="absolute -top-12 right-0 w-10 h-10 rounded-full bg-surface-card border border-border-gold text-primary flex items-center justify-center"><span class="material-symbols-outlined">close</span></button><div class="vbox aspect-video bg-black border border-border-gold rounded overflow-hidden"></div></div>';
    document.body.appendChild(modal);
    const close = () => { modal.classList.add('hidden'); $('.vbox', modal).innerHTML = ''; };
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('button')) close(); });
    const play = src => {
      if (!src) return;
      const id = ytId(src);
      $('.vwrap', modal).classList.toggle('tall', /\/shorts\//.test(src));
      $('.vbox', modal).innerHTML = id
        ? `<iframe class="w-full h-full" src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`
        : `<video class="w-full h-full" src="${src}" controls autoplay></video>`;
      modal.classList.remove('hidden');
    };
    $$('.video-card, .video-thumb-btn').forEach(b => b.addEventListener('click', () => {
      window.__currentVideo = b.getAttribute('data-play') || '';
      const v = D.videolar.find(x => (x.youtube || x.fayl) && (x.youtube || x.fayl) === window.__currentVideo);
      if (v) setFeatured(v, page === 'video'
        ? { img: 'player-img', title: 'player-title', desc: 'player-desc', dur: 'player-duration', cat: 'player-cat' }
        : { img: 'featured-video-img', title: 'featured-video-title', desc: 'featured-video-desc', dur: 'featured-video-duration' });
    }));
    $$('button[aria-label*="ijro etish"]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); play(window.__currentVideo); }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    // "Ochiq muloqot" kartalari — bosilganda video oynada ochiladi
    $$('.muloqot-card, .short-card').forEach(b => b.addEventListener('click', () => play(b.getAttribute('data-play'))));
    // Video sahifasi: davr + turkum filtrlarini birgalikda qo'llash
    const tTabs = $$('.turkum-tab');
    if (tTabs.length) {
      let selT = new URLSearchParams(location.search).get('turkum') || 'all';
      const styleTab = (t, on) => {
        t.setAttribute('aria-pressed', on);
        ['bg-primary', 'text-on-primary', 'border-border-gold'].forEach(c => t.classList.toggle(c, on));
        ['bg-surface-card', 'text-on-surface-muted', 'border-border-subtle'].forEach(c => t.classList.toggle(c, !on));
      };
      const STEP = 9; let shown = STEP;
      const vgrid = $('.video-card').parentElement;
      const foot = document.createElement('div');
      foot.className = 'flex flex-col items-center gap-4 pt-10';
      foot.innerHTML = `<p class="hidden font-body text-body-md text-on-surface-muted">Bu bo'limda hozircha video yo'q</p>
        <button type="button" class="hidden inline-flex items-center gap-2 px-6 py-3 rounded border border-border-gold text-primary hover:bg-primary-container transition-colors font-label text-label-lg">Yana ko'rsatish</button>`;
      vgrid.after(foot);
      const apply = () => {
        const selP = ($('.video-tab[aria-pressed="true"]') || {}).dataset?.period || 'all';
        tTabs.forEach(t => styleTab(t, t.dataset.turkumTab === selT));
        const match = $$('.video-card').filter(c => (selP === 'all' || c.dataset.period === selP) && (selT === 'all' || c.dataset.turkum === selT));
        $$('.video-card').forEach(c => { const i = match.indexOf(c); c.classList.toggle('hidden', i < 0 || i >= shown); });
        vgrid.classList.toggle('shorts-grid', selT === 'shorts');
        foot.firstElementChild.classList.toggle('hidden', match.length > 0);
        foot.lastElementChild.classList.toggle('hidden', match.length <= shown);
        // Pleyerdagi video filtrga tushmasa — filtrdagi birinchi videoni ko'rsatamiz
        const vis = $$('.video-card').filter(c => !c.classList.contains('hidden'));
        if (vis.length && !vis.some(c => c.getAttribute('data-play') === window.__currentVideo)) {
          const v = D.videolar.find(x => (x.youtube || x.fayl) === vis[0].getAttribute('data-play'));
          if (v) setFeatured(v, { img: 'player-img', title: 'player-title', desc: 'player-desc', dur: 'player-duration', cat: 'player-cat' });
        }
      };
      foot.lastElementChild.addEventListener('click', () => { shown += STEP; apply(); });
      tTabs.forEach(t => t.addEventListener('click', () => { selT = t.dataset.turkumTab; shown = STEP; apply(); }));
      $$('.video-tab').forEach(t => t.addEventListener('click', () => { shown = STEP; setTimeout(apply, 0); }));
      // Shorts rejimida karta bosilsa — video darhol ochiladi
      vgrid.addEventListener('click', e => {
        const c = e.target.closest('.video-card');
        if (c && vgrid.classList.contains('shorts-grid')) { e.stopPropagation(); play(c.getAttribute('data-play')); }
      }, true);
      apply();
    }
    // Hero'dagi "Video murojaat" — shaxsiy video murojaatni darhol ochadi
    const vm = D.videolar.find(v => v.id === 'video-murojaat');
    if (vm) $$('a').filter(a => /Video murojaat/i.test(a.textContent)).forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); play(vm.youtube || vm.fayl);
    }));
    // "Men haqimda"dagi portret bosilsa — video murojaat
    const portret = document.getElementById('portret-video');
    if (portret && vm) {
      setText(document.getElementById('portret-video-dur'), vm.davomiylik || '');
      portret.addEventListener('click', () => play(vm.youtube || vm.fayl));
    }
    // Sertifikat lightbox'ida rasm
    const lb = document.getElementById('cert-lightbox');
    if (lb) $$('.cert-card').forEach(c => c.addEventListener('click', () => {
      let img = $('#lb-img', lb); const src = c.getAttribute('data-img');
      if (!img) { img = document.createElement('img'); img.id = 'lb-img'; img.className = 'w-full max-h-[50vh] object-contain rounded-sm border border-border-subtle'; $('#lb-title', lb).parentElement.before(img); }
      img.src = src || ''; img.classList.toggle('hidden', !src);
    }));
    // Maqolalar: ko'rinayotgan kartalar soni
    if (page === 'maqolalar') {
      const info = $('nav[aria-label="Sahifalash"] span');
      const count = () => setTimeout(() => {
        const n = $$('.archive-card').filter(c => !c.classList.contains('hidden')).length;
        if (info) info.textContent = n ? `Jami ${n} ta maqola` : 'Hech narsa topilmadi';
      }, 0);
      $$('.archive-tab').forEach(t => t.addEventListener('click', count));
      const q = document.getElementById('article-search'); if (q) q.addEventListener('input', count);
    }
    // Kontakt formasi: tayyor matn Telegram'da (yoki pochtada) ochiladi, odam o'zi yuboradi.
    // Sayt hech narsani o'zi jo'natmaydi — shuning uchun "qabul qilindi" deb yozilmaydi.
    const form = document.getElementById('contact-form');
    if (form) {
      const status = document.getElementById('form-status');
      const val = id => (document.getElementById(id).value || '').trim();
      const text = () => `Saytdan murojaat\nIsm: ${val('f-ism')}\nTelefon: ${val('f-tel')}\nMavzu: ${val('f-mavzu')}\n\n${val('f-matn')}`;
      const say = t => { if (status) { status.textContent = t; status.classList.remove('hidden'); } };
      form.addEventListener('submit', e => {
        e.preventDefault(); e.stopImmediatePropagation(); // Stitch'ning "qabul qilindi" yozuvi ishlamasin
        window.open(`${TG_LINK}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
        say("Telegram ochildi: matn tayyor, endi «Yuborish» tugmasini bosing.");
      }, true);
      const mail = document.getElementById('f-email');
      if (mail) mail.addEventListener('click', () => {
        if (!form.reportValidity()) return;
        const email = ($('a[href^="mailto:"]') || {}).href || '';
        location.href = `${email}?subject=${encodeURIComponent('Saytdan murojaat: ' + val('f-mavzu'))}&body=${encodeURIComponent(text())}`;
        say("Pochta dasturi ochildi: matn tayyor, endi xatni jo'nating.");
      });
    }
  };
})();
