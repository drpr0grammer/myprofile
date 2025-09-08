// Matrix background animation
(function matrixRain() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const characters = '01#$%&@*+={}<>[]ABCDEFGHJKLMNPQRSTUVWXYZ';
  const fontSize = 16;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = new Array(columns).fill(1);
  let intensity = 3; // 1..5

  function draw() {
    columns = Math.floor(canvas.width / fontSize);
    if (drops.length !== columns) drops = new Array(columns).fill(1);
    const fade = 0.04 + (intensity - 1) * 0.03; // 0.04..0.16
    ctx.fillStyle = `rgba(10, 15, 20, ${fade})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ffc6';
    ctx.font = fontSize + 'px JetBrains Mono, monospace';
    const step = 1 + Math.floor((intensity - 1) / 2); // 1..3
    for (let i = 0; i < drops.length; i += 1) {
      const text = characters.charAt(Math.floor(Math.random() * characters.length));
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > (0.965 - intensity * 0.005)) {
        drops[i] = 0;
      }
      drops[i] += step;
    }
    requestAnimationFrame(draw);
  }
  draw();

  // Expose control
  window.__setRainIntensity = function setRainIntensity(v) {
    intensity = Math.min(5, Math.max(1, Number(v) || 3));
  };
})();

// Typewriter effect
(function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const text = el.dataset.text || '';
  let i = 0;
  function tick() {
    el.textContent = text.slice(0, i);
    i = (i + 1);
    if (i <= text.length) {
      setTimeout(tick, 25);
    }
  }
  setTimeout(tick, 600);
})();

// Smooth scroll and active nav
(function navigation() {
  const nav = document.querySelector('.site-nav');
  const btn = document.querySelector('.nav-toggle');
  const list = document.getElementById('nav-list');
  if (btn && nav && list) {
    btn.addEventListener('click', () => {
      const expanded = nav.getAttribute('aria-expanded') === 'true';
      nav.setAttribute('aria-expanded', String(!expanded));
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  }
  document.querySelectorAll('.site-nav a').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        nav?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const links = Array.from(document.querySelectorAll('.site-nav a'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => observer.observe(s));
})();

// Download to PDF (uses print dialog constrained to the CV section via CSS)
(function downloadCV() {
  const btn = document.getElementById('downloadBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    // Suggest a filename in supporting browsers
    document.title = 'Ramadhan-Said-Chota-CV-DR-PROGRAMMER';
    window.print();
    // Restore title soon after
    setTimeout(() => { document.title = 'DR PROGRAMMER — Ramadhan Said Chota'; }, 2500);
  });
})();

// Controls: theme toggle and rain slider
(function controls() {
  const slider = document.getElementById('rainIntensity');
  if (slider) {
    slider.addEventListener('input', () => window.__setRainIntensity?.(slider.value));
  }
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const key = 'drp-theme';
  const saved = localStorage.getItem(key);
  if (saved === 'light') root.classList.add('light');
  toggle?.addEventListener('click', () => {
    root.classList.toggle('light');
    localStorage.setItem(key, root.classList.contains('light') ? 'light' : 'dark');
  });
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact actions: copy email and WhatsApp send
(function contactActions() {
  const emailBtn = document.getElementById('copyEmail');
  emailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('rchorter@gmail.com');
      emailBtn.textContent = 'Copied!';
      setTimeout(() => (emailBtn.textContent = 'Copy Email'), 1500);
    } catch {}
  });

  const waBtn = document.getElementById('sendWhatsapp');
  waBtn?.addEventListener('click', () => {
    const form = document.querySelector('.contact-form');
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const msg = form.querySelector('textarea[name="message"]').value.trim();
    const text = encodeURIComponent(`Hello Ramadhan,\n\nI am ${name || 'a visitor'} (${email || 'no-email'}).\n${msg || 'I would like to connect with you.'}`);
    const phone = '255755350087'; // WhatsApp phone (without +)
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, '_blank');
  });
})();


