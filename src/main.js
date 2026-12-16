import Lenis from 'lenis';
import { createDropScene } from './scene.js';

// 1. Initialize 3D Scene
const canvas = document.getElementById('scene-canvas');
const dropScene = createDropScene(canvas);

// 2. Preloader sequence
const preloader = document.getElementById('pwb-loading-wrap');
const loadingBar = document.getElementById('loading-bar');

let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.random() * 28 + 15;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    if (loadingBar) loadingBar.style.width = '100%';
    setTimeout(() => {
      preloader?.classList.add('is-hidden');
    }, 250);
  } else if (loadingBar) {
    loadingBar.style.width = `${loadProgress}%`;
  }
}, 120);

// 3. Lenis Smooth Scroll (Desktop wheel) + Native Hardware Touch Scroll (Mobile)
const isTouchDevice = window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
const lenis = new Lenis({
  lerp: 0.1,
  smoothWheel: !isTouchDevice,
  syncTouch: false,
  wheelMultiplier: 1.0,
});

const heroHeadline = document.getElementById('ipgz5');
const heroScrollCue = document.getElementById('ipgz5-2');
const finalSection = document.getElementById('ise2k-4-2');
let isFinalInView = false;
let wasHeroHidden = false;
let wasFinalVisible = false;
let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

function refreshScrollBounds() {
  cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function updateScrollUI(progress) {
  dropScene.setScrollProgress(progress);

  // Hero elements fade/slide out as user scrolls past Section 1 (only mutate DOM on state change)
  const shouldHideHero = progress > 0.015;
  if (shouldHideHero !== wasHeroHidden) {
    wasHeroHidden = shouldHideHero;
    heroHeadline?.classList.toggle('is-scrolled-out', shouldHideHero);
    heroScrollCue?.classList.toggle('is-scrolled-out', shouldHideHero);
  }

  // Final section mounts via IntersectionObserver or near bottom (no per-scroll reflow!)
  const shouldShowFinal = isFinalInView || progress >= 0.72;
  if (shouldShowFinal !== wasFinalVisible) {
    wasFinalVisible = shouldShowFinal;
    finalSection?.classList.toggle('is-visible', shouldShowFinal);
  }
}

if (finalSection && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      isFinalInView = entries.some((entry) => entry.isIntersecting);
      if (isFinalInView && !wasFinalVisible) {
        wasFinalVisible = true;
        finalSection.classList.add('is-visible');
      }
    },
    { threshold: 0.08 }
  );
  observer.observe(finalSection);
}

if (!isTouchDevice) {
  lenis.on('scroll', ({ progress }) => {
    updateScrollUI(progress);
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
} else {
  let scrollTickPending = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTickPending) return;
      scrollTickPending = true;
      requestAnimationFrame(() => {
        scrollTickPending = false;
        updateScrollUI(window.scrollY / cachedMaxScroll);
      });
    },
    { passive: true }
  );
}

// 3b. Responsive Mobile / Desktop Layout Synchronization & Hero Orb Alignment
function syncHeroOrbAlignment() {
  if (!heroHeadline) return;
  const rect = heroHeadline.getBoundingClientRect();
  const docCenterY = rect.top + window.scrollY + rect.height * 0.5;
  dropScene.setHeroCenterY(docCenterY);
  refreshScrollBounds();
}

let lastInnerWidth = -1;
let resizeRaf = 0;

function syncResponsiveLayout(force = false) {
  const w = window.innerWidth;
  if (!force && w === lastInnerWidth) {
    refreshScrollBounds();
    return;
  }
  lastInnerWidth = w;
  const isDesktop = w >= 900;
  document.body.classList.toggle('view-desktop', isDesktop);
  document.body.classList.toggle('view-mobile', !isDesktop);
  if (!isTouchDevice) lenis.resize();
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(syncHeroOrbAlignment);
}

syncResponsiveLayout(true);
window.addEventListener('resize', () => syncResponsiveLayout(false), { passive: true });
window.addEventListener('load', () => syncResponsiveLayout(true));
document.fonts?.ready?.then(syncHeroOrbAlignment);

// 4. Full-Screen Menu Overlay
const menuBtn = document.getElementById('iz27l');
const closeMenuBtn = document.getElementById('close-menu-btn');
const menuOverlay = document.getElementById('iz3qu');

function openMenu() {
  menuOverlay?.classList.add('is-open');
  menuOverlay?.setAttribute('aria-hidden', 'false');
  document.documentElement.style.overflow = 'hidden';
  if (!isTouchDevice) lenis.stop();
}

function closeMenu() {
  menuOverlay?.classList.remove('is-open');
  menuOverlay?.setAttribute('aria-hidden', 'true');
  document.documentElement.style.overflow = '';
  if (!isTouchDevice) lenis.start();
}

menuBtn?.addEventListener('click', openMenu);
closeMenuBtn?.addEventListener('click', closeMenu);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOverlay?.classList.contains('is-open')) {
    closeMenu();
  }
});

// 5. Audio Toggle (Ambient Synth Pad via Web Audio API)
const audioBtn = document.getElementById('i6ekg');
const iconMute = document.getElementById('audio-icon-mute');
const iconOn = document.getElementById('audio-icon-on');

let audioCtx = null;
let masterGain = null;
let isPlaying = false;

function startAmbientAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.08;
    masterGain.connect(audioCtx.destination);

    const freqs = [110, 164.81, 220, 277.18];
    freqs.forEach((f) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(masterGain);
      osc.start();
    });
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  masterGain.gain.setTargetAtTime(0.08, audioCtx.currentTime, 0.25);
}

function stopAmbientAudio() {
  if (audioCtx && masterGain) {
    masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.2);
  }
}

audioBtn?.addEventListener('click', () => {
  isPlaying = !isPlaying;
  audioBtn.setAttribute('data-muted', String(!isPlaying));
  if (isPlaying) {
    if (iconMute) iconMute.style.display = 'none';
    if (iconOn) iconOn.style.display = 'block';
    startAmbientAudio();
  } else {
    if (iconMute) iconMute.style.display = 'block';
    if (iconOn) iconOn.style.display = 'none';
    stopAmbientAudio();
  }
});

// 6. EmailJS Automatic Visitor Reply System
const EMAILJS_PUBLIC_KEY = 'bteedfZ-OkQQJCrcj';
const EMAILJS_SERVICE_ID = 'service_xd7mren';
const EMAILJS_TEMPLATE_ID = 'template_zrcsdw5';

if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY') {
  window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const sendBtn = document.getElementById('send-email-btn');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!formStatus || !sendBtn) return;

  if (EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
    formStatus.textContent = 'Configure your EmailJS keys in src/main.js to enable sending.';
    return;
  }

  sendBtn.disabled = true;
  formStatus.textContent = 'Sending...';

  try {
    await window.emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      contactForm
    );
    formStatus.textContent = 'Sent! A polite auto-reply has been sent to your email.';
    contactForm.reset();
  } catch (err) {
    formStatus.textContent = 'Could not send right now. Please try again.';
    console.error('EmailJS error:', err);
  } finally {
    sendBtn.disabled = false;
  }
});

const footerForm = document.getElementById('footer-contact-form');
const footerStatus = document.getElementById('footer-form-status');
const footerSendBtn = document.getElementById('footer-send-btn');

footerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!footerStatus || !footerSendBtn) return;

  footerSendBtn.disabled = true;
  footerStatus.textContent = 'Sending...';

  try {
    await window.emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      footerForm
    );
    footerStatus.textContent = 'Sent! A polite auto-reply has been sent to your email.';
    footerForm.reset();
  } catch (err) {
    footerStatus.textContent = 'Could not send right now. Please try again.';
    console.error('EmailJS error:', err);
  } finally {
    footerSendBtn.disabled = false;
  }
});
