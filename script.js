/* =========================================================
   BIRTHDAY SURPRISE WEBSITE — script.js
   Organized into small, focused functions.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initAmbientDecor();      // continuous balloons / confetti / sparkles / hearts
  initCursorGlow();
  initSurpriseButton();
  initGalleryModal();
  initMusicControl();
  initGalleryRevealOnScroll();
});

/* =========================================================
   1. PARTICLE CANVAS — soft glowing golden dust in background
   ========================================================= */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight * (document.body.scrollHeight / window.innerHeight || 1);
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = Math.min(70, Math.floor(window.innerWidth / 18));

  function makeParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      speed: Math.random() * 0.3 + 0.05,
      drift: Math.random() * 0.4 - 0.2,
      alpha: Math.random() * 0.5 + 0.2,
      twinkle: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(makeParticle());

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.phase += p.twinkle;
      const flicker = (Math.sin(p.phase) + 1) / 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 215, 0, ${p.alpha * flicker})`;
      ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
      ctx.shadowBlur = 6;
      ctx.fill();

      p.y -= p.speed;
      p.x += p.drift;
      if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* =========================================================
   2. AMBIENT DECOR — balloons, confetti, floating emoji, hearts
   ========================================================= */
function initAmbientDecor() {
  const balloonLayer = document.getElementById('balloon-layer');
  const confettiLayer = document.getElementById('confetti-layer');
  const emojiLayer = document.getElementById('emoji-layer');
  const heartLayer = document.getElementById('heart-layer');

  const balloonEmojis = ['🎈', '🎈', '🎈'];
  const balloonColors = ['#FFD700', '#f4d47c', '#ffffff'];
  const confettiColors = ['#FFD700', '#f4d47c', '#ffffff', '#b8962f'];
  const floatingEmojis = ['🎉', '🎂', '🎈', '✨', '⭐'];

  // -- Balloons: spawn continuously, gentle rise + sway --
  function spawnBalloon() {
    const el = document.createElement('span');
    el.className = 'balloon';
    el.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    el.style.left = Math.random() * 96 + '%';
    el.style.color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    const riseDuration = 14 + Math.random() * 10;
    const swayDuration = 3 + Math.random() * 2;
    el.style.animationDuration = `${riseDuration}s, ${swayDuration}s`;
    el.style.fontSize = (1.8 + Math.random() * 1.4) + 'rem';
    balloonLayer.appendChild(el);
    setTimeout(() => el.remove(), riseDuration * 1000 + 200);
  }

  // -- Confetti: gentle continuous fall --
  function spawnConfetti() {
    const el = document.createElement('span');
    el.className = 'confetti-piece';
    el.style.left = Math.random() * 100 + '%';
    el.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    const fallDuration = 6 + Math.random() * 5;
    el.style.animationDuration = `${fallDuration}s, ${1 + Math.random()}s`;
    el.style.opacity = 0.5 + Math.random() * 0.5;
    confettiLayer.appendChild(el);
    setTimeout(() => el.remove(), fallDuration * 1000 + 200);
  }

  // -- Occasional floating birthday emoji --
  function spawnFloatingEmoji() {
    const el = document.createElement('span');
    el.className = 'floating-emoji';
    el.textContent = floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
    el.style.left = Math.random() * 92 + '%';
    const duration = 9 + Math.random() * 5;
    el.style.animationDuration = duration + 's';
    emojiLayer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  // -- Occasional floating heart --
  function spawnHeart() {
    const el = document.createElement('span');
    el.className = 'floating-heart';
    el.textContent = '❤️';
    el.style.left = Math.random() * 92 + '%';
    const duration = 8 + Math.random() * 4;
    el.style.animationDuration = duration + 's';
    heartLayer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  // Kick off continuous ambient spawning at gentle intervals
  setInterval(spawnBalloon, 2200);
  setInterval(spawnConfetti, 450);
  setInterval(spawnFloatingEmoji, 3200);
  setInterval(spawnHeart, 5000);

  // Seed a few immediately so the page doesn't feel empty on load
  for (let i = 0; i < 5; i++) setTimeout(spawnBalloon, i * 400);
  for (let i = 0; i < 15; i++) setTimeout(spawnConfetti, i * 120);
}

/* =========================================================
   3. CURSOR GLOW — soft golden light following the mouse
   ========================================================= */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch devices

  window.addEventListener('mousemove', (e) => {
    glow.style.opacity = '1';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  window.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  // Occasional mouse sparkle trail
  let lastSpark = 0;
  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSpark < 60) return;
    lastSpark = now;
    createMouseSpark(e.clientX, e.clientY);
  });
}

function createMouseSpark(x, y) {
  const spark = document.createElement('span');
  spark.style.position = 'fixed';
  spark.style.left = x + 'px';
  spark.style.top = y + 'px';
  spark.style.width = '4px';
  spark.style.height = '4px';
  spark.style.borderRadius = '50%';
  spark.style.background = '#FFD700';
  spark.style.boxShadow = '0 0 8px 2px rgba(255,215,0,0.8)';
  spark.style.pointerEvents = 'none';
  spark.style.zIndex = '4';
  spark.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
  document.body.appendChild(spark);

  requestAnimationFrame(() => {
    spark.style.transform = `translate(${(Math.random() - 0.5) * 30}px, ${(Math.random() - 0.5) * 30}px) scale(0)`;
    spark.style.opacity = '0';
  });

  setTimeout(() => spark.remove(), 650);
}

/* =========================================================
   4. SURPRISE BUTTON — ripple + opening animation sequence
   ========================================================= */
function initSurpriseButton() {
  const btn = document.getElementById('open-surprise-btn');
  const introScreen = document.getElementById('intro-screen');
  const cardScreen = document.getElementById('card-screen');
  const sparkleBurst = document.getElementById('sparkle-burst');
  const card = document.querySelector('.birthday-card');

  btn.addEventListener('click', (e) => {
    createRipple(e, btn);
    triggerSparkleBurst(sparkleBurst);
    startBackgroundMusic();

    // Fade out intro, then reveal the card screen
    introScreen.classList.add('fade-out');

    setTimeout(() => {
      introScreen.classList.add('hidden');
      cardScreen.classList.remove('hidden');
      // trigger reflow so the card animation replays cleanly
      void card.offsetWidth;
      card.classList.add('card-in');
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }, 850);
  }, { once: true }); // the surprise only opens once per visit
}

function createRipple(event, button) {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height) * 1.2;
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

function triggerSparkleBurst(container) {
  const count = 40;
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 260;
    spark.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    spark.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    spark.style.left = centerX + 'px';
    spark.style.top = centerY + 'px';
    spark.style.animationDelay = (Math.random() * 0.15) + 's';
    container.appendChild(spark);
    setTimeout(() => spark.remove(), 1300);
  }
}

/* =========================================================
   5. PHOTO GALLERY MODAL
   ========================================================= */
function initGalleryModal() {
  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('modal-image');
  const closeBtn = document.getElementById('modal-close');
  const galleryImages = document.querySelectorAll('.gallery-item img');

  galleryImages.forEach(img => {
    img.parentElement.setAttribute('tabindex', '0');
    img.parentElement.addEventListener('click', () => openModal(img.src, img.alt));
    img.parentElement.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openModal(img.src, img.alt);
    });
  });

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* Reveal gallery items with a staggered fade as they enter view */
function initGalleryRevealOnScroll() {
  const items = document.querySelectorAll('.gallery-item');
  if (!('IntersectionObserver' in window)) {
    items.forEach(i => i.classList.add('reveal'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('reveal'), index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => observer.observe(item));
}

/* =========================================================
   6. BACKGROUND MUSIC CONTROL
   ========================================================= */
let musicState = 'stopped'; // 'stopped' | 'playing' | 'paused' | 'muted'

function initMusicControl() {
  const music = document.getElementById('bg-music');
  const toggleBtn = document.getElementById('music-toggle');
  const icon = document.getElementById('music-icon');

  music.volume = 0;

  toggleBtn.addEventListener('click', () => {
    if (musicState === 'stopped') {
      startBackgroundMusic();
    } else if (musicState === 'playing') {
      music.pause();
      musicState = 'paused';
      updateMusicIcon(icon, toggleBtn);
    } else if (musicState === 'paused') {
      music.play().catch(() => {});
      musicState = 'playing';
      updateMusicIcon(icon, toggleBtn);
    }
  });

  // expose for startBackgroundMusic() to sync icon state
  window.__updateMusicIcon = () => updateMusicIcon(icon, toggleBtn);
}

function startBackgroundMusic() {
  const music = document.getElementById('bg-music');
  if (musicState === 'playing') return;

  music.volume = 0;
  const playPromise = music.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      /* Autoplay may be blocked until user interacts — the click that
         called this function counts as interaction, so this is a
         safety net for edge cases. */
    });
  }
  musicState = 'playing';

  // Smooth fade-in over ~2.5s
  let vol = 0;
  const fade = setInterval(() => {
    vol += 0.04;
    if (vol >= 0.55) {
      vol = 0.55;
      clearInterval(fade);
    }
    music.volume = vol;
  }, 100);

  if (window.__updateMusicIcon) window.__updateMusicIcon();
}

function updateMusicIcon(icon, btn) {
  if (musicState === 'playing') {
    icon.textContent = '🔊';
    btn.classList.add('playing');
  } else if (musicState === 'paused') {
    icon.textContent = '▶️';
    btn.classList.remove('playing');
  } else {
    icon.textContent = '🔈';
    btn.classList.remove('playing');
  }
}
