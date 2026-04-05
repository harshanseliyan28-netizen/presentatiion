/* ═══════════════════════════════════════════════════════════════
   Team 08 — E-Commerce Frontend Presentation
   script.js — Separated from original single HTML file
═══════════════════════════════════════════════════════════════ */

/* ── PARTICLES ── */
    const cvs = document.getElementById('particles-canvas'), ctx2 = cvs.getContext('2d');
    let W, H, pts = [];
    function rsz() { W = cvs.width = innerWidth; H = cvs.height = innerHeight }
    rsz(); window.addEventListener('resize', rsz);
    class Pt {
      constructor() { this.reset() }
      reset() { this.x = Math.random() * W; this.y = Math.random() * H; this.r = Math.random() * 1.5 + .3; this.vx = (Math.random() - .5) * .3; this.vy = (Math.random() - .5) * .3; this.a = Math.random() * .4 + .1; this.c = ['#00d4ff', '#0066ff', '#7c3aed', '#ec4899'][0 | Math.random() * 4] }
      update() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset() }
      draw() { ctx2.beginPath(); ctx2.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx2.fillStyle = this.c; ctx2.globalAlpha = this.a; ctx2.fill() }
    }
    for (let i = 0; i < 100; i++)pts.push(new Pt());
    function drawLines() { for (let i = 0; i < pts.length; i++)for (let j = i + 1; j < pts.length; j++) { const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy); if (d < 120) { ctx2.beginPath(); ctx2.moveTo(pts[i].x, pts[i].y); ctx2.lineTo(pts[j].x, pts[j].y); ctx2.strokeStyle = '#00d4ff'; ctx2.globalAlpha = (1 - d / 120) * .06; ctx2.lineWidth = .5; ctx2.stroke() } } }
    function anim() { ctx2.clearRect(0, 0, W, H); pts.forEach(p => { p.update(); p.draw() }); drawLines(); ctx2.globalAlpha = 1; requestAnimationFrame(anim) }
    anim();

    /* ── THEME ── */
    const sv = localStorage.getItem('t08')
    if (sv) document.documentElement.setAttribute('data-theme', sv);
    function tgTh() { const c = document.documentElement.getAttribute('data-theme'); const n = c === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); localStorage.setItem('t08', n); const ic = document.getElementById('thi'); if (ic) ic.className = n === 'dark' ? 'fa fa-sun' : 'fa fa-moon' }
    const thi = document.getElementById('thi');
    if (thi) thi.className = document.documentElement.getAttribute('data-theme') === 'dark' ? 'fa fa-sun' : 'fa fa-moon';

    /* ── MOBILE MENU ── */
    function tgMm() { document.getElementById('mmenu').classList.toggle('op'); document.getElementById('hbtn').classList.toggle('op') }
    function cMm() { document.getElementById('mmenu').classList.remove('op'); document.getElementById('hbtn').classList.remove('op') }

    /* ── AUTO PRESENTATION ── */
    let autoPlayInterval = null, apSect = -1;
    const apList = ['hero', 'about', 'objectives', 'features', 'technologies', 'team', 'workflow', 'demo', 'challenges', 'future'];
    function toggleAutoPlay() {
      const b = document.getElementById('autoPlayBtn'), i = document.getElementById('playIcon');
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval); autoPlayInterval = null;
        i.className = 'fa fa-tv'; b.style.boxShadow = ''; b.style.borderColor = '';
        showToast('Auto Presentation Stopped');
      } else {
        i.className = 'fa fa-stop'; b.style.boxShadow = '0 0 15px var(--c1)'; b.style.borderColor = 'var(--c1)';
        if (apSect >= apList.length - 1) apSect = -1;
        showToast('Auto Presentation Started');
        const scrollNext = () => {
          apSect++;
          if (apSect >= apList.length) { toggleAutoPlay(); return; }
          const e = document.getElementById(apList[apSect]);
          if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        scrollNext();
        autoPlayInterval = setInterval(scrollNext, 5000); // 5 seconds per section
      }
    }
    function showToast(msg) {
      let t = document.getElementById('ap-toast');
      if (!t) {
        t = document.createElement('div'); t.id = 'ap-toast'; document.body.appendChild(t);
        t.style.cssText = 'position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:var(--gl2);color:var(--tx);padding:10px 20px;border-radius:30px;box-shadow:0 10px 30px var(--g1);border:1px solid var(--bdc);font-size:0.85rem;font-weight:600;z-index:99999;opacity:0;transition:all 0.4s var(--spring);pointer-events:none;';
      }
      t.textContent = msg;
      t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)';
      setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(-20px)' }, 2500);
    }

    /* ── SCROLL ── */
    window.addEventListener('scroll', () => {
      document.getElementById('nb').classList.toggle('sc', scrollY > 60);
      const h = document.documentElement.scrollHeight - innerHeight;
      document.getElementById('pbar').style.width = (h ? scrollY / h * 100 : 0) + '%';
      ['hero', 'about', 'objectives', 'features', 'technologies', 'team', 'workflow', 'demo', 'challenges', 'future'].forEach(id => {
        const el = document.getElementById(id), lk = document.querySelector(`.nb-links a[href="#${id}"]`);
        if (el && lk) { const r = el.getBoundingClientRect(); lk.classList.toggle('act', r.top <= 80 && r.bottom > 80) }
      });
    });

    /* ── INTERSECTION OBSERVER ── */
    const revEls = document.querySelectorAll('.rv,.rl,.rr,.rs');
    revEls.forEach(el => el.classList.add('ar'));
    const io = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vs'); io.unobserve(e.target) } }) }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    revEls.forEach(el => io.observe(el));
    setTimeout(() => revEls.forEach(el => el.classList.add('vs')), 2200);

    /* ── COUNTERS ── */
    function animCount(el, n) { let c = 0, inc = n / 55; const t = () => { c = Math.min(c + inc, n); el.textContent = Math.floor(c) + (n === 100 ? '%' : '+'); if (c < n) requestAnimationFrame(t); else el.textContent = n + (n === 100 ? '%' : '+') }; t() }
    const cio = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { animCount(e.target, parseInt(e.target.dataset.count)); cio.unobserve(e.target) } }) }, { threshold: .5 });
    document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

    /* ── TECH BARS ── */
    const bio = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.w + '%'; bio.unobserve(e.target) } }) }, { threshold: .3 });
    document.querySelectorAll('[data-w]').forEach(el => bio.observe(el));

/* ══════════════ MEGA JS ENHANCEMENTS ══════════════ */

    /* ── CUSTOM CURSOR ── */
    const cur = document.getElementById('cursor'), curR = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px' });
    (function animCursor() { rx += (mx - rx) * .12; ry += (my - ry) * .12; curR.style.left = rx + 'px'; curR.style.top = ry + 'px'; requestAnimationFrame(animCursor) })();
    document.querySelectorAll('a,button,.ibt,.bp,.bg,.ast,.futc,.mc,.tc,.feat-c').forEach(el => {
      el.addEventListener('mouseenter', () => { cur.style.transform = 'translate(-50%,-50%) scale(2)'; curR.style.transform = 'translate(-50%,-50%) scale(1.5)' });
      el.addEventListener('mouseleave', () => { cur.style.transform = 'translate(-50%,-50%) scale(1)'; curR.style.transform = 'translate(-50%,-50%) scale(1)' });
    });
    document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; curR.style.opacity = '0' });
    document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; curR.style.opacity = '0.8' });

    /* ── BUTTON RIPPLE ── */
    document.querySelectorAll('.bp,.bg').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const r = document.createElement('span'); r.className = 'ripple';
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
        this.appendChild(r); setTimeout(() => r.remove(), 700);
      });
    });

    /* ── CARD 3D TILT (mouse follow) ── */
    document.querySelectorAll('.feat-c,.mc,.futc,.ast').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const cx = r.width / 2, cy = r.height / 2;
        const rx2 = ((y - cy) / cy) * 6, ry2 = ((x - cx) / cx) * -6;
        card.style.transform = `perspective(800px) rotateX(${rx2}deg) rotateY(${ry2}deg) translateY(-8px) scale(1.02)`;
        const gx = (x / r.width) * 100, gy = (y / r.height) * 100;
        card.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(0,212,255,.07), var(--card) 60%)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = ''; card.style.background = '';
      });
    });

    /* ── TYPING EFFECT on hero subtitle ── */
    const htag = document.querySelector('.h-tag');
    if (htag) {
      const orig = htag.innerHTML;
      htag.style.opacity = '1';
    }

    /* ── SECTION ENTRANCE SOUND VISUAL — ripple on sections ── */
    const secIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.setProperty('--entered', '1');
        }
      });
    }, { threshold: .1 });
    document.querySelectorAll('section').forEach(s => secIO.observe(s));

    /* ── PARALLAX ORBS on mouse move ── */
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - .5) * 20, y = (e.clientY / innerHeight - .5) * 20;
      document.querySelectorAll('.orb').forEach((o, i) => {
        const d = (i + 1) * .4;
        o.style.transform = `translate(${x * d}px,${y * d}px)`;
      });
    });

    /* ── GLITCH EFFECT on hover for .nb-brand ── */
    const brand = document.querySelector('.nb-brand');
    if (brand) {
      brand.addEventListener('mouseenter', () => { brand.style.animation = 'glitch .3s steps(2) 2' });
      brand.addEventListener('animationend', () => { brand.style.animation = '' });
    }

    /* ── COUNTER ENHANCED with easing ── */
    function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t) }
    function animCountPro(el, target) {
      let start = null, duration = 1800;
      function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const val = Math.floor(easeOutExpo(p) * target);
        el.textContent = val + (target === 100 ? '%' : '+');
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + (target === 100 ? '%' : '+');
      }
      requestAnimationFrame(step);
    }
    const cio2 = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { animCountPro(e.target, parseInt(e.target.dataset.count)); cio2.unobserve(e.target) } }) }, { threshold: .5 });
    document.querySelectorAll('[data-count]').forEach(el => cio2.observe(el));

    /* ── STAGGER children on card grids ── */
    document.querySelectorAll('.feat-g,.fut-g,.obj-g,.ch-g').forEach(grid => {
      Array.from(grid.children).forEach((c, i) => {
        c.style.transitionDelay = (i * .07) + 's';
      });
    });

    /* ── SCROLL PROGRESS INDICATOR (circular) in bottom right ── */
    const sp = document.createElement('div');
    sp.id = 'scroll-prog';
    sp.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="rgba(0,212,255,.15)" stroke-width="3"/><circle id="spc" cx="24" cy="24" r="20" fill="none" stroke="url(#spg)" stroke-width="3" stroke-linecap="round" stroke-dasharray="125.6" stroke-dashoffset="125.6" transform="rotate(-90 24 24)"/><defs><linearGradient id="spg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#00d4ff"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs></svg><span id="spt">0%</span>`;
    sp.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9000;width:48px;height:48px;cursor:pointer;display:flex;align-items:center;justify-content:center';
    const style2 = document.createElement('style');
    style2.textContent = '#scroll-prog #spt{position:absolute;font-size:.5rem;font-weight:800;color:var(--c1);font-family:var(--fd)}#scroll-prog{opacity:0;transition:opacity .4s}#scroll-prog.vis{opacity:1}';
    document.head.appendChild(style2);
    document.body.appendChild(sp);
    sp.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      const p = h ? scrollY / h : 0;
      const circ = document.getElementById('spc');
      if (circ) circ.style.strokeDashoffset = (125.6 * (1 - p)) + '';
      const st = document.getElementById('spt');
      if (st) st.textContent = Math.round(p * 100) + '%';
      sp.classList.toggle('vis', scrollY > 200);
    });

    /* ── GLITCH KEYFRAMES injected ── */
    const gStyle = document.createElement('style');
    gStyle.textContent = `
@keyframes glitch{
  0%{text-shadow:2px 0 var(--c1),-2px 0 var(--c4)}
  25%{text-shadow:-2px 0 var(--c3),2px 0 var(--c2)}
  50%{text-shadow:2px 0 var(--c4),-2px 0 var(--c1)}
  75%{text-shadow:-2px 0 var(--c2),2px 0 var(--c3)}
  100%{text-shadow:none}
}
.nb-brand:hover{animation:glitch .4s steps(3) forwards!important}
`;
    document.head.appendChild(gStyle);