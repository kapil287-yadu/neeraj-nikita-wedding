/**
 * NEERAJ & NIKITA ROYAL WEDDING - INTERACTIVE JAVASCRIPT
 * Royal Rajasthani Palace Experience • 10 - 12 December 2026 | Jaipur, Rajasthan
 * Designed & Developed by Kapil Yaduvanshi (yaduvanshikapil287@gmail.com)
 */
(function () {
  if (window.__neerajNikitaInitDone) return;
  window.__neerajNikitaInitDone = true;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function bootstrapWeddingExperience() {
    initAudioExperience();
    initRoyalPalaceGate();
    initAutoScrollHoldToPause();
    initContinuousHeroIndicator();
    initLiveCountdown();
    initScheduleFilters();
    initMobileNav();
    initScrollAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapWeddingExperience);
  } else {
    bootstrapWeddingExperience();
  }

/* ==========================================================================
   1. BACKGROUND AUDIO EXPERIENCE (USER'S LATEST WEDDING MUSIC TRACK ONLY)
   ========================================================================== */
let audioEl = null;
let isAudioMuted = false;

function initAudioExperience() {
  audioEl = document.getElementById('wedding-audio');
  if (!audioEl) return;

  audioEl.volume = 0.28;
  audioEl.loop = true;

  const savedMute = sessionStorage.getItem('wedding_music_muted');
  if (savedMute === 'true') {
    isAudioMuted = true;
    updateMusicUI(false);
  } else {
    isAudioMuted = false;
  }

  const toggleBtn = document.getElementById('music-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleMusic);
  }
}

function startDevotionalMusic() {
  if (!audioEl) return;

  if (isAudioMuted) {
    updateMusicUI(false);
    return;
  }

  const playPromise = audioEl.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      updateMusicUI(true);
    }).catch((err) => {
      console.log('Audio autoplay policy note:', err);
      updateMusicUI(false);
    });
  }
}

function toggleMusic() {
  if (!audioEl) return;

  if (!audioEl.paused) {
    audioEl.pause();
    isAudioMuted = true;
    sessionStorage.setItem('wedding_music_muted', 'true');
    updateMusicUI(false);
  } else {
    isAudioMuted = false;
    sessionStorage.setItem('wedding_music_muted', 'false');
    audioEl.play().then(() => {
      updateMusicUI(true);
    }).catch(() => {
      updateMusicUI(false);
    });
  }
}

function updateMusicUI(isPlaying) {
  const toggleBtn = document.getElementById('music-toggle-btn');
  if (!toggleBtn) return;

  const enLabel = toggleBtn.querySelector('.music-en');
  const hiLabel = toggleBtn.querySelector('.music-hi');

  if (isPlaying && !isAudioMuted) {
    toggleBtn.classList.remove('muted');
    if (enLabel) enLabel.textContent = 'Music: ON';
    if (hiLabel) hiLabel.textContent = 'संगीत: चालू';
  } else {
    toggleBtn.classList.add('muted');
    if (enLabel) enLabel.textContent = 'Music: OFF';
    if (hiLabel) hiLabel.textContent = 'संगीत: बंद';
  }
}


/* ==========================================================================
   2. ROYAL RAJASTHANI PALACE GATE + STORYBOOK INVITATION REVEAL SEQUENCE
   ========================================================================== */
let isGateOpened = false;
let isRevealFinished = false;
const revealTimers = [];

function scrollToDec12Events() {
  const dec12Cluster = document.querySelector('.day-cluster-group[data-cluster="day-3"]');
  if (!dec12Cluster) return;

  dec12Cluster.style.display = 'block';
  const header = document.getElementById('wedding-header');
  const headerHeight = header ? header.getBoundingClientRect().height : 70;
  const targetTop = dec12Cluster.getBoundingClientRect().top + window.scrollY - headerHeight - 14;

  window.scrollTo({
    top: Math.max(0, targetTop),
    left: 0,
    behavior: 'instant'
  });
}

function initRoyalPalaceGate() {
  const gateScreen = document.getElementById('welcome-gateway');
  const revealStage = document.getElementById('storybook-reveal-stage');
  const skipBtn = document.getElementById('reveal-skip-btn');
  const tapCta = document.getElementById('emblem-tap-cta');
  const body = document.body;

  generatePalaceSparks();
  generateRevealParticles();

  if (!gateScreen) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clearRevealTimers() {
    while (revealTimers.length) {
      clearTimeout(revealTimers.pop());
    }
  }

  function finishRevealTransition() {
    if (isRevealFinished) return;
    isRevealFinished = true;
    clearRevealTimers();

    // Unlock scroll and position visitor cleanly at 12 December 2026 events behind fading curtain
    body.classList.remove('welcome-locked');
    scrollToDec12Events();

    gateScreen.classList.add('gate-hidden');
    if (revealStage) {
      revealStage.classList.add('reveal-fadeout');
    }

    setTimeout(() => {
      gateScreen.style.display = 'none';
      if (revealStage) {
        revealStage.style.display = 'none';
      }
      // Start polished automatic scrolling smoothly from 12 Dec events
      startAutoScroll();
    }, prefersReducedMotion ? 250 : 620);
  }

  function openRoyalGate() {
    if (isGateOpened) return;
    isGateOpened = true;

    // Start background music immediately upon user interaction
    startDevotionalMusic();

    // Respect reduced motion accessibility preference
    if (prefersReducedMotion || !revealStage) {
      gateScreen.classList.add('gate-opening');
      revealTimers.push(setTimeout(finishRevealTransition, 350));
      return;
    }

    // 1. Existing royal palace doors swing open + prepare storybook stage behind doors
    gateScreen.classList.add('gate-opening');
    revealStage.classList.add('is-active');

    // 2. Doors open -> fade out gate & show emerging wedding invitation card
    revealTimers.push(setTimeout(() => {
      gateScreen.classList.add('gate-hidden');
      revealStage.classList.add('phase-card');
    }, 1150));

    // 3. Hide gate DOM & unfold card into ornate opening royal envelope with golden glow
    revealTimers.push(setTimeout(() => {
      gateScreen.style.display = 'none';
      revealStage.classList.add('phase-envelope');
    }, 2050));

    // 4. Reveal whimsical storybook-style animated couple gently swinging together
    revealTimers.push(setTimeout(() => {
      revealStage.classList.add('phase-couple');
    }, 3050));

    // 5. Transition smoothly into website landing at 12 December 2026 events section
    revealTimers.push(setTimeout(() => {
      finishRevealTransition();
    }, 4750));
  }

  // Tapping anywhere on the gate or the TAP TO OPEN text triggers opening
  gateScreen.addEventListener('click', openRoyalGate);
  if (tapCta) {
    tapCta.addEventListener('click', (e) => {
      e.stopPropagation();
      openRoyalGate();
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finishRevealTransition();
    });
  }
}

function generatePalaceSparks() {
  const container = document.getElementById('palace-sparks-wrap');
  if (!container) return;

  const count = window.innerWidth < 768 ? 18 : 32;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'gold-sparkle-dot';
    const size = Math.random() * 4 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = (Math.random() * 7) + 's';
    p.style.animationDuration = (Math.random() * 5 + 5) + 's';
    p.style.opacity = (Math.random() * 0.6 + 0.3).toString();
    container.appendChild(p);
  }
}

function generateRevealParticles() {
  const container = document.getElementById('reveal-particles-wrap');
  if (!container) return;

  const count = window.innerWidth < 768 ? 14 : 24;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'reveal-particle';
    const size = Math.random() * 4 + 2.2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = (Math.random() * 75 + 18) + '%';
    p.style.animationDelay = (Math.random() * 3.5) + 's';
    p.style.animationDuration = (Math.random() * 3.5 + 4) + 's';
    container.appendChild(p);
  }
}


/* ==========================================================================
   3. POLISHED AUTOMATIC SCROLL — HOLD TO PAUSE & SWIPE TO RESUME
   ========================================================================== */
let isAutoScrollActive = false;
let isHoldingFinger = false;
let isManualInteracting = false;
let resumeTimeoutId = null;
let autoScrollRafId = null;
let autoScrollAccumulator = 0;
// Slightly faster (~18% faster than 0.50 px/frame = ~35.4 px/sec at 60fps)
const AUTO_SCROLL_SPEED = 0.59;

function initAutoScrollHoldToPause() {
  // Respect reduced-motion accessibility preference
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // HOLD TO PAUSE: Pressing & holding a finger anywhere on content pauses immediately
  const onHoldStart = (e) => {
    // Never interfere with interactive controls or entrance overlays
    if (e.target && e.target.closest && e.target.closest('a, button, input, iframe, select, textarea, .nav-item, #music-toggle-btn, #welcome-gateway, #storybook-reveal-stage')) {
      return;
    }
    isHoldingFinger = true;
  };

  // RELEASE TO RESUME: When finger is released, resume from exact position
  const onHoldEnd = () => {
    if (isHoldingFinger) {
      isHoldingFinger = false;
      if (isAutoScrollActive && !isManualInteracting && !autoScrollRafId) {
        autoScrollRafId = requestAnimationFrame(runAutoScrollLoop);
      }
    }
  };

  window.addEventListener('touchstart', onHoldStart, { passive: true });
  window.addEventListener('touchend', onHoldEnd, { passive: true });
  window.addEventListener('touchcancel', onHoldEnd, { passive: true });

  window.addEventListener('pointerdown', onHoldStart, { passive: true });
  window.addEventListener('pointerup', onHoldEnd, { passive: true });
  window.addEventListener('pointercancel', onHoldEnd, { passive: true });

  window.addEventListener('mousedown', onHoldStart, { passive: true });
  window.addEventListener('mouseup', onHoldEnd, { passive: true });

  // MANUAL SWIPING: Smoothly pause during manual scrolling, resume after a short delay
  const onManualSwipe = (e) => {
    isManualInteracting = true;
    if (resumeTimeoutId) clearTimeout(resumeTimeoutId);

    // Resume scrolling smoothly 1.4s after the guest finishes swiping
    resumeTimeoutId = setTimeout(() => {
      isManualInteracting = false;
      if (isAutoScrollActive && !isHoldingFinger && !autoScrollRafId) {
        autoScrollRafId = requestAnimationFrame(runAutoScrollLoop);
      }
    }, 1400);
  };

  window.addEventListener('wheel', onManualSwipe, { passive: true });
  window.addEventListener('touchmove', onManualSwipe, { passive: true });

  // Navigation items and buttons should pause temporarily
  document.querySelectorAll('.nav-item, .btn-contact-action, .filter-btn, .btn-explore-invitation').forEach(el => {
    el.addEventListener('click', () => {
      isManualInteracting = true;
      if (resumeTimeoutId) clearTimeout(resumeTimeoutId);
      resumeTimeoutId = setTimeout(() => {
        isManualInteracting = false;
        if (isAutoScrollActive && !isHoldingFinger && !autoScrollRafId) {
          autoScrollRafId = requestAnimationFrame(runAutoScrollLoop);
        }
      }, 2000);
    });
  });
}

function startAutoScroll() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  isAutoScrollActive = true;
  isHoldingFinger = false;
  isManualInteracting = false;
  autoScrollAccumulator = 0;

  if (autoScrollRafId) cancelAnimationFrame(autoScrollRafId);
  autoScrollRafId = requestAnimationFrame(runAutoScrollLoop);
}

function runAutoScrollLoop() {
  if (!isAutoScrollActive || isHoldingFinger || isManualInteracting) {
    autoScrollRafId = null;
    return;
  }

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  // Automatically stop when the bottom is reached
  if (window.scrollY >= maxScroll - 4) {
    isAutoScrollActive = false;
    autoScrollRafId = null;
    return;
  }

  autoScrollAccumulator += AUTO_SCROLL_SPEED;
  if (autoScrollAccumulator >= 1) {
    const pixels = Math.floor(autoScrollAccumulator);
    window.scrollBy({ top: pixels, left: 0, behavior: 'instant' });
    autoScrollAccumulator -= pixels;
  }

  autoScrollRafId = requestAnimationFrame(runAutoScrollLoop);
}

function initContinuousHeroIndicator() {
  const indicator = document.getElementById('hero-scroll-indicator');
  const exploreBtn = document.getElementById('btn-explore-invitation');

  const scrollToNext = (e) => {
    e.preventDefault();
    const coupleSection = document.getElementById('couple');
    if (coupleSection) {
      coupleSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (indicator) {
    indicator.addEventListener('click', scrollToNext);
  }
  if (exploreBtn) {
    exploreBtn.addEventListener('click', scrollToNext);
  }
}


/* ==========================================================================
   4. WEDDING COUNTDOWN TIMER (12 DECEMBER 2026)
   ========================================================================== */
function initLiveCountdown() {
  const weddingDate = new Date('2026-12-12T11:00:00+05:30').getTime();

  const daysEl = document.getElementById('days-val') || document.getElementById('cd-days');
  const hoursEl = document.getElementById('hours-val') || document.getElementById('cd-hours');
  const minsEl = document.getElementById('minutes-val') || document.getElementById('cd-minutes');
  const secsEl = document.getElementById('seconds-val') || document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function update() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}


/* ==========================================================================
   5. WEDDING SCHEDULE DAY-WISE FILTER TABS
   ========================================================================== */
function initScheduleFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dayClusters = document.querySelectorAll('.day-cluster-group');

  if (!filterBtns.length || !dayClusters.length) return;

  // Preserve chronological all-dates visibility by default
  dayClusters.forEach(cluster => {
    cluster.style.display = 'block';
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      dayClusters.forEach(cluster => {
        if (targetFilter === 'all' || cluster.getAttribute('data-cluster') === targetFilter) {
          cluster.style.display = 'block';
        } else {
          cluster.style.display = 'none';
        }
      });
    });
  });
}


/* ==========================================================================
   6. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
}


/* ==========================================================================
   7. CALENDAR EVENT HELPERS
   ========================================================================== */
window.addToCalendar = function(title, startISO, endISO, location, details) {
  const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${startISO}/${endISO}&details=${encodeURIComponent(
    details
  )}&location=${encodeURIComponent(location)}`;

  window.open(gCalUrl, '_blank');
};

window.downloadAllEventsICS = function() {
  const events = [
    {
      title: "Tel Mandap Ceremony - Neeraj & Nikita Wedding",
      desc: "Traditional Tel Mandap ceremony at Tulsi Marriage Garden, Jaipur",
      start: "20261210T100000",
      end: "20261210T120000"
    },
    {
      title: "Khanamati Magar / Khamani - Neeraj & Nikita Wedding",
      desc: "Khanamati Magar ritual and celebratory dinner",
      start: "20261210T180000",
      end: "20261210T210000"
    },
    {
      title: "Haldi Ceremony - Neeraj & Nikita Wedding",
      desc: "Turmeric blessings and celebratory rituals",
      start: "20261211T100000",
      end: "20261211T130000"
    },
    {
      title: "Chak Ceremony - Neeraj & Nikita Wedding",
      desc: "Chak auspicious ritual",
      start: "20261211T140000",
      end: "20261211T150000"
    },
    {
      title: "Mahila Sangeet - Neeraj & Nikita Wedding",
      desc: "Musical dance and celebratory evening",
      start: "20261211T150000",
      end: "20261211T190000"
    },
    {
      title: "Bhat Ceremony - Neeraj & Nikita Wedding",
      desc: "Grand maternal family welcoming and traditional gifts ceremony",
      start: "20261211T210000",
      end: "20261211T233000"
    },
    {
      title: "Lagan-Tika - Neeraj & Nikita Wedding",
      desc: "Formal auspicious tilak ceremony between families",
      start: "20261212T110000",
      end: "20261212T133000"
    },
    {
      title: "Preetibhoj / Wedding Feast - Neeraj & Nikita Wedding",
      desc: "Royal wedding feast honoring all esteemed guests",
      start: "20261212T191500",
      end: "20261212T233000"
    },
    {
      title: "Baraat Prasthan - Neeraj & Nikita Wedding",
      desc: "Grand wedding procession with royal music and fanfare",
      start: "20261212T200000",
      end: "20261212T223000"
    },
    {
      title: "Panigrahan Sanskar (Wedding Vows) - Neeraj & Nikita",
      desc: "Sacred Saat Phere around holy Agni at auspicious Muhurat",
      start: "20261212T223000",
      end: "20261213T030000"
    }
  ];

  const venueLoc = "Tulsi Marriage Garden, Near Bhairav Circle, Pratap Nagar, Jaipur, Rajasthan, India";

  let icsContent = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Neeraj Nikita Wedding//IN\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\n";

  events.forEach((ev, idx) => {
    icsContent += "BEGIN:VEVENT\r\n";
    icsContent += `UID:wedding-event-${idx + 1}-202612@neerajnikita.com\r\n`;
    icsContent += `DTSTAMP:20261121T120000Z\r\n`;
    icsContent += `DTSTART;TZID=Asia/Kolkata:${ev.start}\r\n`;
    icsContent += `DTEND;TZID=Asia/Kolkata:${ev.end}\r\n`;
    icsContent += `SUMMARY:${ev.title}\r\n`;
    icsContent += `DESCRIPTION:${ev.desc}\r\n`;
    icsContent += `LOCATION:${venueLoc}\r\n`;
    icsContent += `STATUS:CONFIRMED\r\n`;
    icsContent += "END:VEVENT\r\n";
  });

  icsContent += "END:VCALENDAR\r\n";

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'Neeraj_Nikita_Wedding_Schedule_2026.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


/* ==========================================================================
   8. VENUE ADDRESS COPY
   ========================================================================== */
window.copyVenueAddress = function() {
  const addressText = "Tulsi Marriage Garden, Near Bhairav Circle, Pratap Nagar, Jaipur, Rajasthan, India";
  
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(addressText).then(showToast);
  } else {
    const tempInput = document.createElement('textarea');
    tempInput.value = addressText;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast();
  }

  function showToast() {
    const toast = document.getElementById('copy-toast');
    if (toast) {
      toast.style.display = 'block';
      setTimeout(() => {
        toast.style.display = 'none';
      }, 3000);
    }
  }
};


/* ==========================================================================
   9. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const items = document.querySelectorAll('.nav-item');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  items.forEach((item) => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}
})();
