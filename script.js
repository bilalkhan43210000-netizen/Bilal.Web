/* ============================================================
   BILAL PORTFOLIO — script.js
   Vanilla JavaScript · No dependencies loaded separately
   GSAP, Three.js, Typed.js loaded via CDN
   ============================================================ */

'use strict';

/* ---- CDN SCRIPT LOADER ---- */
function loadScript(src, onload) {
  const s = document.createElement('script');
  s.src = src;
  s.onload = onload;
  document.head.appendChild(s);
}

/* ============================================================
   LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    initAnimations();
  }, 2000);
});

document.body.style.overflow = 'hidden';

/* ============================================================
   TYPED.JS — Typing Animation
   ============================================================ */
loadScript('https://cdn.jsdelivr.net/npm/typed.js@2.0.12/lib/typed.min.js', () => {
  new Typed('#typed-text', {
    strings: [
      'Frontend Developer',
      'Backend Developer',
      'AI Learner',
      'JavaScript Developer',
      'React Developer',
      'Full Stack Engineer',
    ],
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1800,
    loop: true,
    showCursor: false,
  });
});

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

// Smooth follower
function animateCursor() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor scale on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .service-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
    cursor.style.background = 'var(--secondary)';
    follower.style.width = '56px';
    follower.style.height = '56px';
    follower.style.borderColor = 'rgba(6,182,212,0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.background = 'var(--primary)';
    follower.style.width = '36px';
    follower.style.height = '36px';
    follower.style.borderColor = 'rgba(79,70,229,0.5)';
  });
});

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / total * 100) + '%';
}, { passive: true });

/* ============================================================
   NAVBAR
   ============================================================ */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}, { passive: true });

/* ============================================================
   HERO CANVAS — Particle Network
   ============================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const particles = [];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 2 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79, 70, 229, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function connect() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.18;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(79, 70, 229, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    requestAnimationFrame(loop);
  }
  loop();
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for sibling elements
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
          // Trigger skill bar animation
          if (entry.target.classList.contains('skill-card')) {
            entry.target.classList.add('animate');
          }
        }, Math.min(idx * 80, 400));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(ease * target);
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   SKILL TABS FILTER
   ============================================================ */
function initSkillTabs() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-tab');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ============================================================
   PROJECT FILTER
   ============================================================ */
function initProjectFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const cats = card.getAttribute('data-project') || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ============================================================
   CARD TILT EFFECT
   ============================================================ */
function initCardTilt() {
  const tiltCards = document.querySelectorAll('.project-card, .service-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = (y - cy) / cy * -6;
      const rotY = (x - cx) / cx * 6;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

/* ============================================================
   TESTIMONIALS SLIDER
   ============================================================ */
function initTestimonialsSlider() {
  const track = document.getElementById('testimonials-track');
  const dots = document.querySelectorAll('.slider-dots .dot');
  if (!track || !dots.length) return;

  let current = 0;
  const total = dots.length;
  let autoplayTimer;

  function goTo(idx) {
    current = idx;
    track.style.transform = `translateX(calc(-${idx * 100}% - ${idx * 28}px))`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  function next() {
    goTo((current + 1) % total);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(autoplayTimer);
      goTo(i);
      startAutoplay();
    });
  });

  function startAutoplay() {
    autoplayTimer = setInterval(next, 4500);
  }
  startAutoplay();
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoader = submitBtn.querySelector('.btn-loader');
  const successMsg = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });
    if (!valid) return;

    // Simulate send
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.style.display = 'inline-flex';
      btnLoader.style.display = 'none';
      submitBtn.disabled = false;
      successMsg.style.display = 'flex';
      form.reset();
      setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
    }, 1800);
  });

  // Clear border on focus
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => { input.style.borderColor = ''; });
  });
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   PARALLAX — subtle bg shift on scroll
   ============================================================ */
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
      canvas.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });
}

/* ============================================================
   MOUSE GLOW EFFECT ON SECTIONS
   ============================================================ */
function initMouseGlow() {
  document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.hero-particles');
    if (!glow) return;
    // Update CSS variable for radial highlight
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  });
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.offsetTop - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   SKILL BAR OBSERVER (direct trigger for visible ones)
   ============================================================ */
function initSkillBars() {
  const skillCards = document.querySelectorAll('.skill-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillCards.forEach(card => observer.observe(card));
}

/* ============================================================
   HERO FLOATING ORBS — CSS-driven, but JS positions them
   ============================================================ */
function initHeroParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const orbs = [
    { size: 300, x: '10%', y: '20%', color: 'rgba(79,70,229,0.08)', blur: 80, duration: 8 },
    { size: 200, x: '70%', y: '60%', color: 'rgba(6,182,212,0.07)', blur: 60, duration: 12 },
    { size: 150, x: '50%', y: '10%', color: 'rgba(139,92,246,0.07)', blur: 50, duration: 10 },
  ];

  orbs.forEach((orb, i) => {
    const el = document.createElement('div');
    el.style.cssText = `
      position: absolute;
      width: ${orb.size}px;
      height: ${orb.size}px;
      left: ${orb.x};
      top: ${orb.y};
      background: radial-gradient(circle, ${orb.color}, transparent 70%);
      border-radius: 50%;
      filter: blur(${orb.blur}px);
      animation: float ${orb.duration}s ease-in-out ${i * 2}s infinite alternate;
      pointer-events: none;
    `;
    container.appendChild(el);
  });
}

/* ============================================================
   GSAP — Enhanced animations (loaded async)
   ============================================================ */
function initGSAP() {
  loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js', () => {
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js', () => {
      if (typeof gsap === 'undefined') return;

      gsap.registerPlugin(ScrollTrigger);

      // Section titles entrance
      gsap.utils.toArray('.section-title').forEach(el => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });

      // Service cards stagger
      gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
          y: 50,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.08,
          ease: 'power3.out',
        });
      });

      // Timeline items
      gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' },
          x: -30,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power2.out',
        });
      });

      // Footer brand
      gsap.from('.footer-brand', {
        scrollTrigger: { trigger: '.footer', start: 'top 90%' },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    });
  });
}

/* ============================================================
   LAZY LOADING for images
   ============================================================ */
function initLazyLoad() {
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
    });
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          observer.unobserve(img);
        }
      });
    });
    document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
  }
}

/* ============================================================
   KEYBOARD ACCESSIBILITY
   ============================================================ */
function initAccessibility() {
  // Skip to main content
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* ============================================================
   INIT ALL
   ============================================================ */
function initAnimations() {
  initHeroCanvas();
  initScrollReveal();
  initCounters();
  initSkillTabs();
  initProjectFilter();
  initCardTilt();
  initTestimonialsSlider();
  initContactForm();
  initBackToTop();
  initParallax();
  initMouseGlow();
  initSmoothScroll();
  initSkillBars();
  initHeroParticles();
  initGSAP();
  initLazyLoad();
  initAccessibility();
}

/* ============================================================
   PERFORMANCE: requestIdleCallback for non-critical tasks
   ============================================================ */
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Preload next-section images, etc.
    console.log('%c⚡ Bilal Portfolio Loaded', 'color: #4F46E5; font-size: 14px; font-weight: bold;');
    console.log('%cBuilt with HTML · CSS · JavaScript', 'color: #06B6D4; font-size: 12px;');
  });
}
