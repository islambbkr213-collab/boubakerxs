(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isDesign = document.body.classList.contains('t-design');
  const baseHue = isDesign ? 14 : 232;

  /* ---------- text fills ---------- */
  const age = () => {
    const b = new Date(S.birth), n = new Date();
    let a = n.getFullYear() - b.getFullYear();
    const m = n.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--;
    return a;
  };
  const bio = $('[data-bio]');
  if (bio) bio.textContent = S.bio[isDesign ? 'design' : 'edit'].replace('{age}', age());
  $$('[data-city]').forEach(e => e.textContent = S.city);
  $$('[data-age]').forEach(e => e.textContent = age());
  $$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

  /* ---------- nav: blur grows while scrolling ---------- */
  const nav = $('#nav'), story = $('#story');
  const onScroll = () => {
    const t = Math.min(scrollY / 140, 1);
    nav.style.setProperty('--nb', (t * 24).toFixed(1) + 'px');
    nav.style.setProperty('--na', (t * 0.5).toFixed(3));
    if (story) {
      const r = story.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.8 - r.top) / Math.max(r.height, 1)));
      story.style.setProperty('--p', p.toFixed(3));
      $$('.step', story).forEach((s, i) => s.classList.toggle('on', p > i / 3 + 0.02));
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- reveal on scroll ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const watch = (root = document) => $$('.reveal:not(.in)', root).forEach(el => rio.observe(el));

  /* ---------- media helpers ---------- */
  const all = [];
  const reg = w => { if (w._id == null) w._id = all.push(w) - 1; return w._id; };
  const embed = u => {
    if (!u) return '';
    let m = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
    if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return `<iframe src="https://player.vimeo.com/video/${m[1]}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    return `<video src="${esc(u)}" controls autoplay playsinline></video>`;
  };
  const img = w => w.thumb ? `<img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy">` : '';

  const card = (w, i) => `
    <article class="card reveal${w.video || w.thumb ? ' hit' : ''}" data-id="${reg(w)}" style="--h:${(baseHue + i * 11) % 360}">
      <div class="thumb">${img(w)}${w.video ? '<span class="play"></span>' : ''}</div>
      <div class="meta"><h3>${esc(w.title)}</h3><p>${esc(w.cat || '')}</p></div>
    </article>`;

  /* ---------- lightbox ---------- */
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="lb-x" aria-label="Close">×</button><div class="lb-box"></div>';
  document.body.append(lb);
  const box = $('.lb-box', lb), dotsEl = $('#dots');
  const openLb = w => {
    const v = embed(w.video);
    if (!v && !w.thumb) return;
    box.className = 'lb-box ' + (v ? 'is-video' : 'is-img');
    box.innerHTML = v || `<img src="${esc(w.thumb)}" alt="${esc(w.title)}">`;
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
    dotsEl && dotsEl.classList.add('paused');
  };
  const closeLb = () => {
    lb.classList.remove('open'); box.innerHTML = ''; document.body.style.overflow = '';
    dotsEl && dotsEl.classList.remove('paused');
  };
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-x')) closeLb(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  document.addEventListener('click', e => {
    const el = e.target.closest('.card.hit, .slide.on');
    if (el) openLb(all[+el.dataset.id]);
  });

  /* ---------- EDITING: banner ---------- */
  const st = $('#stage');
  if (st) {
    const feat = S.editing.filter(w => w.featured).slice(0, 5);
    const list = feat.length ? feat : S.editing.slice(0, 4);
    st.innerHTML = list.map((w, i) => `
      <div class="slide${w.video || w.thumb ? ' hit' : ''}" data-id="${reg(w)}">
        <div class="thumb" style="--h:${(baseHue + i * 17) % 360};--ar:auto">${img(w)}</div>
        ${w.video ? '<span class="big-play"></span>' : ''}
        <div class="cap2"><small>${esc(w.cat)}</small><h3>${esc(w.title)}</h3><p>${esc(w.desc || '')}</p></div>
      </div>`).join('');
    dotsEl.innerHTML = list.map((_, i) => `<button class="dot" aria-label="Slide ${i + 1}"><i></i></button>`).join('');
    const slides = $$('.slide', st), ds = $$('.dot', dotsEl);
    let cur = 0;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('on', i === cur));
      ds.forEach((d, i) => { d.classList.remove('on', 'done'); if (i < cur) d.classList.add('done'); });
      void dotsEl.offsetWidth;
      ds[cur].classList.add('on');
    };
    ds.forEach((d, i) => {
      d.addEventListener('click', () => go(i));
      $('i', d).addEventListener('animationend', () => go(cur + 1));
    });
    st.addEventListener('pointerenter', () => dotsEl.classList.add('paused'));
    st.addEventListener('pointerleave', () => { if (!lb.classList.contains('open')) dotsEl.classList.remove('paused'); });
    let x0 = 0;
    st.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    st.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    });
    go(0);
  }

  /* ---------- EDITING: filtered grid ---------- */
  const grid = $('#grid');
  if (grid) {
    const cats = ['All', ...new Set(S.editing.map(w => w.cat))];
    const fl = $('#cats');
    fl.innerHTML = cats.map((c, i) => `<button class="pill${i ? '' : ' on'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    const draw = c => {
      grid.innerHTML = S.editing.filter(w => c === 'All' || w.cat === c).map(card).join('');
      grid.classList.remove('fade'); void grid.offsetWidth; grid.classList.add('fade');
      $$('.card', grid).forEach(el => el.classList.add('in'));
    };
    fl.addEventListener('click', e => {
      const b = e.target.closest('.pill'); if (!b) return;
      $$('.pill', fl).forEach(p => p.classList.toggle('on', p === b));
      draw(b.dataset.c);
    });
    draw('All');
  }

  /* ---------- DESIGN: sections + scroll-spy ---------- */
  const secs = $('#sections');
  if (secs) {
    const pills = $('#pills');
    pills.innerHTML = S.design.map((c, i) => `<a class="pill${i ? '' : ' on'}" href="#${c.id}" data-t="${c.id}">${esc(c.title)}</a>`).join('');
    secs.innerHTML = S.design.map(c => `
      <section class="sec" id="${c.id}" data-ar="${c.ar || '4/3'}">
        <div class="sec-h reveal"><div><h2>${esc(c.title)}</h2><p>${esc(c.blurb || '')}</p></div><span class="count">${c.items.length} projects</span></div>
        <div class="grid">${c.items.map(card).join('')}</div>
      </section>`).join('');
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      $$('.pill', pills).forEach(p => {
        const on = p.dataset.t === e.target.id;
        p.classList.toggle('on', on);
        if (on) pills.scrollTo({ left: p.offsetLeft - pills.clientWidth / 2 + p.clientWidth / 2, behavior: 'smooth' });
      });
    }), { rootMargin: '-35% 0px -60% 0px' });
    $$('.sec', secs).forEach(s => spy.observe(s));
  }

  /* ---------- contact buttons ---------- */
  const lr = $('#links');
  if (lr) {
    const L = [];
    if (S.email) L.push(['Email me', 'mailto:' + S.email, true]);
    if (S.whatsapp) L.push(['WhatsApp', 'https://wa.me/' + S.whatsapp.replace(/\D/g, ''), !S.email]);
    if (S.behance) L.push(['Behance', S.behance]);
    if (S.instagram) L.push(['Instagram', S.instagram]);
    if (S.youtube) L.push(['YouTube', S.youtube]);
    lr.innerHTML = L.length
      ? L.map(([t, u, p]) => `<a class="btn${p ? ' primary' : ''}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join('')
      : '<span class="chip">Contact details coming soon</span>';
  }

  /* ---------- page transitions ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href$=".html"],a[href="./"],a[href="index.html"]');
    if (!a || a.target || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); document.body.classList.add('leaving');
    setTimeout(() => location.href = a.href, 320);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });

  watch();
})();
