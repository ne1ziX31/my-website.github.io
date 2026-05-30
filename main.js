// Scroll-triggered fade-up
const obs = new IntersectionObserver(
  entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }),
  { threshold: 0.12 }
);
document.querySelectorAll('.fade-up,.fade-left,.fade-right,.scale-in').forEach(el => obs.observe(el));

// Section titles — trigger underline sweep
const titleObs = new IntersectionObserver(
  entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }),
  { threshold: 0.2 }
);
document.querySelectorAll('.section-title').forEach(el => titleObs.observe(el));

// Parallax on hero


// Nav shadow on scroll
window.addEventListener('scroll', () => {
  const navEl = document.querySelector('nav');
  if (window.scrollY > 40) { navEl.classList.add('scrolled'); }
  else { navEl.classList.remove('scrolled'); navEl.style.boxShadow = ''; }
}, { passive: true });

// Animate donate-legal on section enter
const donateSection = document.querySelector('#donate');
if (donateSection) {
  const dObs = new IntersectionObserver(e => {
    if (e[0].isIntersecting) {
      donateSection.querySelectorAll('.donate-amt').forEach((b,i) => {
        b.style.opacity = '0'; b.style.transform = 'translateY(16px)';
        setTimeout(() => { b.style.transition = 'opacity .4s ease, transform .4s ease'; b.style.opacity = '1'; b.style.transform = 'none'; }, 100 + i * 80);
      });
    }
  }, { threshold: 0.3 });
  dObs.observe(donateSection);
}

// Donate amount toggle
document.querySelectorAll('.donate-amt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.donate-amt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const val = btn.textContent.trim();
    const mb = document.querySelector('.donate-main');
    mb.textContent = val === 'Other' ? '💛 Enter Custom Amount' : '💛 Donate ' + val + ' Now';
  });
});

// Vol option toggle
document.querySelectorAll('.vol-opt').forEach(opt => {
  opt.addEventListener('click', () => opt.classList.toggle('active'));
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({ behavior:'smooth', block:'start' }) }
  });
});

// Mobile nav
document.querySelector('.nav-hamburger').addEventListener('click', function(){
  const nl = document.querySelector('.nav-links');
  const open = nl.style.display === 'flex';
  nl.style.display = open ? 'none' : 'flex';
  nl.style.flexDirection = 'column';
  nl.style.position = 'absolute';
  nl.style.top = '70px';
  nl.style.left = '0'; nl.style.right = '0';
  nl.style.background = 'rgba(15,31,61,.98)';
  nl.style.padding = '20px 28px';
  nl.style.gap = '18px';
  nl.style.zIndex = '199';
  nl.style.borderBottom = '1px solid rgba(201,151,43,.18)';
});

// 3D tilt on passionate cards
document.querySelectorAll('.passionate-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -14;
    card.style.transform = 'translateY(-8px) perspective(600px) rotateX(' + y + 'deg) rotateY(' + x + 'deg)';
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// Magnetic donate button
const donateBtn = document.querySelector('.donate-main');
if (donateBtn) {
  donateBtn.addEventListener('mousemove', e => {
    const r = donateBtn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) * 0.22;
    const y = (e.clientY - r.top - r.height/2) * 0.22;
    donateBtn.style.transform = 'translateY(-3px) scale(1.03) translate(' + x + 'px,' + y + 'px)';
    donateBtn.style.animation = 'none';
  });
  donateBtn.addEventListener('mouseleave', () => {
    donateBtn.style.transform = '';
    donateBtn.style.animation = 'pulseDonate 2.8s ease-in-out infinite';
  });
}

// Endorsement card tilt on hover
document.querySelectorAll('.endorse-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
    card.style.transform = 'translateY(-6px) perspective(800px) rotateX(' + y + 'deg) rotateY(' + x + 'deg)';
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});
// ── Smooth RAF-driven marquee (never interrupted by scroll/DOM events) ──
(function() {
  var inner = document.getElementById('marqueeInner');
  if (!inner) return;
  // Clone all items for seamless infinite loop
  var items = Array.from(inner.children);
  items.forEach(function(item) { inner.appendChild(item.cloneNode(true)); });
  var x = 0;
  var speed = 0.45;
  var halfWidth = inner.scrollWidth / 2;
  window.addEventListener('resize', function() { halfWidth = inner.scrollWidth / 2; }, { passive: true });
  var paused = false;
  var strip = inner.parentElement;
  strip.addEventListener('mouseenter', function() { paused = true; });
  strip.addEventListener('mouseleave', function() { paused = false; });
  function tick() {
    if (!paused) {
      x -= speed;
      if (Math.abs(x) >= halfWidth) x = 0;
      inner.style.transform = 'translateX(' + x + 'px) translateZ(0)';
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();