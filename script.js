/* ============================================================
   SARATH.M — Motion Graphics Portfolio Engine
   - Kinetic Preloader & Scroll Choreography
   - Hero Particle + Geometric Slash Canvas
   - Real-Time Interactive 4-Stage Motion Reel Canvas
   - Magnetic Buttons, 3D Parallax, CV & Showcase Modals
   ============================================================ */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----------------------------------------------------------
  // 1. PRELOADER CURTAIN
  // ----------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPct = document.getElementById('preloaderPct');

  function runPreloader() {
    if (!preloader || prefersReducedMotion) {
      if (preloader) preloader.classList.add('is-done');
      document.body.classList.add('is-ready');
      animateCounters();
      return;
    }

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 14) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        if (preloaderBar) preloaderBar.style.width = '100%';
        if (preloaderPct) preloaderPct.textContent = '100%';
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
          animateCounters();
        }, 220);
      } else {
        if (preloaderBar) preloaderBar.style.width = `${progress}%`;
        if (preloaderPct) preloaderPct.textContent = `${String(progress).padStart(2, '0')}%`;
      }
    }, 45);
  }

  // ----------------------------------------------------------
  // 2. COUNT-UP STATS
  // ----------------------------------------------------------
  let countersStarted = false;
  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.count-up').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      if (prefersReducedMotion) {
        el.textContent = target;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target);
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // ----------------------------------------------------------
  // 3. SCROLL PROGRESS, ACTIVE NAV & REVEALS
  // ----------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main > section, main > footer');

  function updateScrollUI() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top && sec.id) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal-item').forEach((el) => revealObserver.observe(el));

  // ----------------------------------------------------------
  // 4. CUSTOM CURSOR & MAGNETIC INTERACTIONS
  // ----------------------------------------------------------
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  if (cursorDot && cursorRing && !prefersReducedMotion) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function animateCursorRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursorRing);
    }
    requestAnimationFrame(animateCursorRing);

    document.querySelectorAll('a, button, .project-card, .process-step').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hover'));
    });
  }

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // Hero 3D Parallax Frame & Live SMPTE Timecode HUD
  const heroParallax = document.getElementById('heroParallax');
  const heroTimecode = document.getElementById('heroTimecode');
  let heroMouseNx = 0;
  let heroMouseNy = 0;

  if (heroParallax && !prefersReducedMotion) {
    const heroSec = document.getElementById('home');
    heroSec?.addEventListener('mousemove', (e) => {
      const rect = heroSec.getBoundingClientRect();
      heroMouseNx = (e.clientX - rect.left) / rect.width - 0.5;
      heroMouseNy = (e.clientY - rect.top) / rect.height - 0.5;
      heroParallax.style.transform = `perspective(900px) rotateY(${heroMouseNx * 8}deg) rotateX(${-heroMouseNy * 6}deg)`;
    });
    heroSec?.addEventListener('mouseleave', () => {
      heroMouseNx = 0;
      heroMouseNy = 0;
      heroParallax.style.transform = '';
    });
  }

  if (heroTimecode && !prefersReducedMotion) {
    let tcFrames = 102 * 60;
    setInterval(() => {
      tcFrames = (tcFrames + 2) % (3600 * 60);
      const totalSec = Math.floor(tcFrames / 60);
      const mins = Math.floor(totalSec / 60) % 60;
      const secs = totalSec % 60;
      const frames = tcFrames % 60;
      heroTimecode.textContent = `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
    }, 33);
  }

  // 3D Perspective Tilt + Glare on Featured Project Cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const thumb = card.querySelector('.project-thumb');
    card.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 10;
      const ry = (px - 0.5) * 10;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      if (thumb) {
        thumb.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        thumb.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Frosted Glass Pointer Spotlight on What I Do Cards
  document.querySelectorAll('.service-item').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion) return;
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${px.toFixed(1)}%`);
      card.style.setProperty('--my', `${py.toFixed(1)}%`);
    });
  });

  // Core Technical Skills Interactive Filter + iPhone Liquid-Glass Spotlight
  const aboutSkillsCard = document.querySelector('.about-skills');
  if (aboutSkillsCard && !prefersReducedMotion) {
    aboutSkillsCard.addEventListener('mousemove', (e) => {
      const rect = aboutSkillsCard.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      aboutSkillsCard.style.setProperty('--mx', `${px.toFixed(1)}%`);
      aboutSkillsCard.style.setProperty('--my', `${py.toFixed(1)}%`);
    });
  }

  const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillChips = document.querySelectorAll('.skill-chip');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.skillFilter || 'all';
      skillFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      skillChips.forEach((chip) => {
        const cat = chip.dataset.cat;
        if (filter === 'all') {
          chip.classList.remove('is-dimmed', 'is-matched');
        } else if (cat === filter) {
          chip.classList.remove('is-dimmed');
          chip.classList.add('is-matched');
        } else {
          chip.classList.remove('is-matched');
          chip.classList.add('is-dimmed');
        }
      });
    });
  });

  // Scroll-Linked Parallax on About Crimson Slab
  const crimsonSlab = document.getElementById('crimsonSlab');
  if (crimsonSlab && !prefersReducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = crimsonSlab.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (window.innerHeight * 0.5 - rect.top) / window.innerHeight));
        crimsonSlab.style.transform = `rotate(${-4 + progress * 3}deg) translateY(${progress * -14}px)`;
      },
      { passive: true }
    );
  }

  // ----------------------------------------------------------
  // 5. HERO MOTION GRAPHICS PARTICLE + BEZIER + SLASH CANVAS
  // ----------------------------------------------------------
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    const hCtx = heroCanvas.getContext('2d');
    let hW = 0;
    let hH = 0;

    function resizeHeroCanvas() {
      hW = heroCanvas.width = heroCanvas.offsetWidth;
      hH = heroCanvas.height = heroCanvas.offsetHeight;
    }
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas);

    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random() * 1400,
      y: Math.random() * 800,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2.2 + 1,
      isCrimson: Math.random() > 0.6,
      kind: Math.random() > 0.78 ? 'slash' : Math.random() > 0.58 ? 'diamond' : 'dot',
      alpha: Math.random() * 0.45 + 0.14,
    }));

    function drawHeroCanvas(now = 0) {
      const t = now * 0.001;
      hCtx.clearRect(0, 0, hW, hH);

      // Subtle architectural grid lines
      hCtx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      hCtx.lineWidth = 1;
      for (let x = 0; x < hW; x += 96) {
        hCtx.beginPath();
        hCtx.moveTo(x, 0);
        hCtx.lineTo(x, hH);
        hCtx.stroke();
      }

      // Animated After Effects Bezier Motion Path across background
      const pxOffset = heroMouseNx * 40;
      const pyOffset = heroMouseNy * 28;
      hCtx.save();
      hCtx.strokeStyle = 'rgba(225, 29, 36, 0.18)';
      hCtx.lineWidth = 1.4;
      hCtx.setLineDash([6, 8]);
      hCtx.lineDashOffset = -t * 28;
      hCtx.beginPath();
      hCtx.moveTo(0, hH * 0.72 + pyOffset);
      hCtx.bezierCurveTo(
        hW * 0.32 + pxOffset,
        hH * 0.35 - pyOffset,
        hW * 0.68 - pxOffset,
        hH * 0.85 + pyOffset,
        hW,
        hH * 0.28
      );
      hCtx.stroke();
      hCtx.restore();

      // Kinetic particles, keyframe diamonds, and slashes
      particles.forEach((p) => {
        p.x += p.vx + heroMouseNx * 0.35;
        p.y += p.vy + heroMouseNy * 0.25;
        if (p.x < 0) p.x = hW;
        if (p.x > hW) p.x = 0;
        if (p.y < 0) p.y = hH;
        if (p.y > hH) p.y = 0;

        hCtx.save();
        hCtx.globalAlpha = p.alpha;
        hCtx.strokeStyle = p.isCrimson ? '#e11d24' : '#ffffff';
        hCtx.fillStyle = p.isCrimson ? '#e11d24' : '#ffffff';

        if (p.kind === 'slash') {
          hCtx.lineWidth = 1.6;
          hCtx.beginPath();
          hCtx.moveTo(p.x - 6, p.y + 9);
          hCtx.lineTo(p.x + 6, p.y - 9);
          hCtx.stroke();
        } else if (p.kind === 'diamond') {
          // Keyframe diamond marker
          hCtx.translate(p.x, p.y);
          hCtx.rotate(Math.PI / 4);
          hCtx.lineWidth = 1.2;
          hCtx.strokeRect(-p.size * 1.4, -p.size * 1.4, p.size * 2.8, p.size * 2.8);
        } else {
          hCtx.beginPath();
          hCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          hCtx.fill();
        }
        hCtx.restore();
      });

      if (!prefersReducedMotion) requestAnimationFrame(drawHeroCanvas);
    }
    requestAnimationFrame(drawHeroCanvas);
  }

  // ----------------------------------------------------------
  // 6. MOTION REEL VIDEO PLAYER & STAGE SYNC
  // ----------------------------------------------------------
  const reelVideo = document.getElementById('motionReelVideo');
  const reelStage = reelVideo?.closest('.motion-stage');
  const reelPlayToggle = document.getElementById('reelPlayToggle');
  const reelCenterPlay = document.getElementById('reelCenterPlay');
  const reelCenterIcon = document.getElementById('reelCenterIcon');
  const reelMuteToggle = document.getElementById('reelMuteToggle');
  const reelProgressFill = document.getElementById('reelProgressFill');
  const reelTimeText = document.getElementById('reelTimeText');
  const reelStageBadge = document.getElementById('reelStageBadge');
  const reelScrubber = document.getElementById('reelScrubber');
  const heroReelDuration = document.getElementById('heroReelDuration');
  const stepButtons = document.querySelectorAll('.process-step');

  const STAGE_NAMES = [
    'STAGE 01 // CONCEPT & GRID',
    'STAGE 02 // STORYBOARD FRAMES',
    'STAGE 03 // DESIGN & ANIMATE',
    'STAGE 04 // SOUND & FINAL OUTPUT',
  ];

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getActiveStage(cur, dur) {
    if (!dur) return 0;
    const ratio = cur / dur;
    if (ratio < 0.25) return 0;
    if (ratio < 0.5) return 1;
    if (ratio < 0.75) return 2;
    return 3;
  }

  function syncPlayerUI() {
    if (!reelVideo) return;
    const cur = reelVideo.currentTime || 0;
    const dur = reelVideo.duration || 0;
    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    const stageIdx = getActiveStage(cur, dur);

    if (reelProgressFill) reelProgressFill.style.width = `${pct}%`;
    if (reelTimeText) reelTimeText.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (reelStageBadge) reelStageBadge.textContent = STAGE_NAMES[stageIdx];

    stepButtons.forEach((btn, i) => {
      btn.classList.toggle('active', i === stageIdx);
    });

    const isPlaying = !reelVideo.paused && !reelVideo.ended;
    const icon = isPlaying ? '❚❚' : '▶';
    if (reelPlayToggle) reelPlayToggle.textContent = icon;
    if (reelCenterIcon) reelCenterIcon.textContent = icon;
    if (reelStage) reelStage.classList.toggle('is-paused', !isPlaying);
    if (reelMuteToggle) reelMuteToggle.textContent = reelVideo.muted ? '🔇' : '🔊';
  }

  function toggleReelPlay() {
    if (!reelVideo) return;
    if (reelVideo.paused) {
      reelVideo.play().catch(() => {});
    } else {
      reelVideo.pause();
    }
    syncPlayerUI();
  }

  if (reelVideo) {
    reelVideo.addEventListener('loadedmetadata', () => {
      if (heroReelDuration && reelVideo.duration) {
        heroReelDuration.textContent = `${formatTime(reelVideo.duration)} • Showreel`;
      }
      syncPlayerUI();
    });
    reelVideo.addEventListener('timeupdate', syncPlayerUI);
    reelVideo.addEventListener('play', syncPlayerUI);
    reelVideo.addEventListener('pause', syncPlayerUI);
    reelVideo.addEventListener('volumechange', syncPlayerUI);
    if (prefersReducedMotion) reelVideo.pause();
    syncPlayerUI();
  }

  reelPlayToggle?.addEventListener('click', toggleReelPlay);
  reelCenterPlay?.addEventListener('click', toggleReelPlay);

  reelMuteToggle?.addEventListener('click', () => {
    if (!reelVideo) return;
    reelVideo.muted = !reelVideo.muted;
    if (!reelVideo.muted && reelVideo.paused) {
      reelVideo.play().catch(() => {});
    }
    syncPlayerUI();
  });

  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!reelVideo) return;
      const idx = Number(btn.dataset.step || 0);
      const dur = reelVideo.duration || 0;
      if (dur > 0) {
        reelVideo.currentTime = (idx / 4) * dur;
      }
      reelVideo.play().catch(() => {});
      syncPlayerUI();
    });
  });

  reelScrubber?.addEventListener('click', (e) => {
    if (!reelVideo || !reelVideo.duration) return;
    const rect = reelScrubber.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    reelVideo.currentTime = pct * reelVideo.duration;
    syncPlayerUI();
  });

  function jumpToMotionReel() {
    document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' });
    if (reelVideo) {
      reelVideo.play().catch(() => {});
      syncPlayerUI();
    }
    const playerCard = document.querySelector('.motion-player-card');
    if (playerCard) {
      playerCard.classList.add('is-focused');
      setTimeout(() => playerCard.classList.remove('is-focused'), 1800);
    }
  }

  document.getElementById('heroShowreelBtn')?.addEventListener('click', jumpToMotionReel);
  document.getElementById('heroReelPill')?.addEventListener('click', jumpToMotionReel);

  document.getElementById('reelFullscreenBtn')?.addEventListener('click', () => {
    if (reelVideo?.requestFullscreen) {
      reelVideo.requestFullscreen();
    } else {
      const player = document.querySelector('.motion-player-card');
      if (player?.requestFullscreen) {
        if (!document.fullscreenElement) player.requestFullscreen();
        else document.exitFullscreen();
      }
    }
  });

  // ----------------------------------------------------------
  // 7. CREDENTIALS ANIMATED TABS, GLIDER & ARROW NAVIGATION
  // ----------------------------------------------------------
  const credTabs = Array.from(document.querySelectorAll('.cred-tab'));
  const credPanels = Array.from(document.querySelectorAll('.cred-panel'));
  const credTabGlider = document.getElementById('credTabGlider');
  let activeTabIndex = 0;

  function positionTabGlider(tabBtn) {
    if (!credTabGlider || !tabBtn) return;
    credTabGlider.style.width = `${tabBtn.offsetWidth}px`;
    credTabGlider.style.transform = `translateX(${tabBtn.offsetLeft - 6}px)`;
  }

  function activateCredTab(index) {
    if (!credTabs.length) return;
    activeTabIndex = (index + credTabs.length) % credTabs.length;
    const selectedTab = credTabs[activeTabIndex];
    const targetId = `tab-${selectedTab.dataset.tab}`;

    credTabs.forEach((tab, i) => {
      const isSelected = i === activeTabIndex;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    credPanels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.hidden = !match;
      panel.classList.remove('is-active');
      if (match) {
        // Force reflow so staggered animations and skill meters play smoothly
        void panel.offsetWidth;
        panel.classList.add('is-active');
      }
    });

    positionTabGlider(selectedTab);
  }

  credTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateCredTab(idx));
  });

  document.querySelectorAll('[data-jump-tab]').forEach((card) => {
    card.addEventListener('click', () => {
      const targetKey = card.dataset.jumpTab;
      const idx = credTabs.findIndex((t) => t.dataset.tab === targetKey);
      if (idx !== -1) activateCredTab(idx);
    });
  });

  document.getElementById('credPrevBtn')?.addEventListener('click', () => activateCredTab(activeTabIndex - 1));
  document.getElementById('credNextBtn')?.addEventListener('click', () => activateCredTab(activeTabIndex + 1));

  window.addEventListener('resize', () => {
    positionTabGlider(credTabs[activeTabIndex]);
  });

  // Initial glider alignment after fonts/layout settle
  requestAnimationFrame(() => positionTabGlider(credTabs[0]));
  window.addEventListener('load', () => positionTabGlider(credTabs[activeTabIndex]));
  document.fonts?.ready?.then(() => positionTabGlider(credTabs[activeTabIndex]));

  document.getElementById('dossierCvBtn')?.addEventListener('click', () => {
    openModal(document.getElementById('cvModal'));
  });

  // ----------------------------------------------------------
  // 8. PROJECT SHOWCASE DATA & MODALS
  // ----------------------------------------------------------
  const POSTER_SERIES = {
    calypso: {
      img: 'assets/work-poster-calypso.jpg',
      alt: 'Calypso Branding Digital Boost Campaign Poster',
      badge: 'POSTER 01 // CALYPSO 1:1',
      sub: 'Calypso Branding • 1:1 Campaign Poster',
      fit: false,
      title: 'Calypso Branding — Digital Boost Campaign',
      desc: '1:1 promotional campaign poster designed for Calypso Branding featuring bold Malayalam & English display typography, service badges, and laptop showcase composition.',
    },
    hearkerala: {
      img: 'assets/work-poster.jpg',
      alt: 'Hear Kerala Campaign Poster Design',
      badge: 'POSTER 02 // HEAR KERALA',
      sub: 'Hear Kerala • Healthcare Campaign Poster',
      fit: true,
      title: 'Hear Kerala — Awareness & Ad Campaign',
      desc: 'Regional advertising poster series combining relatable portrait photography, high-contrast Malayalam speech-bubble typography, feature icons, and clear branch contact details.',
    },
  };

  let activePosterKey = 'calypso';

  function setPosterSeries(key) {
    const entry = POSTER_SERIES[key];
    if (!entry) return;
    activePosterKey = key;

    const cardThumb = document.getElementById('posterCardThumb');
    const cardImg = document.getElementById('posterCardImg');
    const cardBadge = document.getElementById('posterCardBadge');
    const cardSub = document.getElementById('posterCardSub');

    if (cardThumb) cardThumb.classList.toggle('poster-fit', entry.fit);
    if (cardImg) {
      cardImg.src = entry.img;
      cardImg.alt = entry.alt;
    }
    if (cardBadge) cardBadge.textContent = entry.badge;
    if (cardSub) cardSub.textContent = entry.sub;

    document.querySelectorAll('.poster-tab-btn').forEach((btn) => {
      const isSelected = btn.dataset.posterId === key;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    document.querySelectorAll('.modal-poster-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.posterId === key);
    });

    if (projectModal?.classList.contains('is-open') && !document.getElementById('modalPosterTabs')?.hidden) {
      const modalImg = document.getElementById('projectModalImg');
      if (modalImg) {
        modalImg.src = entry.img;
        modalImg.alt = entry.alt;
      }
      document.getElementById('projectModalTitle').textContent = entry.title;
      document.getElementById('projectModalDesc').textContent = entry.desc;
    }
  }

  document.querySelectorAll('.poster-tab-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPosterSeries(btn.dataset.posterId);
    });
  });

  document.querySelectorAll('.modal-poster-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPosterSeries(btn.dataset.posterId);
    });
  });

  const PROJECT_DATA = {
    branding: {
      cat: 'BRANDING & ADVERTISING',
      title: 'Visual Identity & Packaging Systems',
      img: 'assets/work-branding.jpg',
      desc: 'End-to-end brand identity systems, packaging layouts, typography hierarchy, and advertising key visuals engineered for print and digital impact.',
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Branding & Advertising'],
    },
    poster: {
      cat: 'CAMPAIGN & POSTER SERIES',
      title: POSTER_SERIES.calypso.title,
      img: POSTER_SERIES.calypso.img,
      desc: POSTER_SERIES.calypso.desc,
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Campaign Design', 'Typography'],
    },
    web: {
      cat: 'WEB DESIGN & FRONT-END',
      title: 'Interactive Web & Mobile UI Systems',
      img: 'assets/work-web.jpg',
      desc: 'Responsive digital layouts and campaign landing pages built with clean semantic code, smooth interactions, and cross-device precision.',
      tools: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    },
    motion: {
      cat: 'MOTION GRAPHICS & VIDEO PRODUCTION',
      title: 'Kinetic Motion & Post-Production Reel',
      img: 'assets/work-motion.jpg',
      desc: 'Dynamic 2D/3D motion graphics, title animations, multicamera editing, color grading, and rhythmic sound design synced to brand storytelling.',
      tools: ['After Effects', 'Premiere Pro', 'Adobe Audition', 'Color Correction', 'Multicamera Editing'],
    },
  };

  const projectModal = document.getElementById('projectModal');
  const cvModal = document.getElementById('cvModal');
  const contactModal = document.getElementById('contactModal');

  function openModal(modal) {
    modal?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
    const modalVideo = document.getElementById('projectModalVideo');
    if (modalVideo) {
      modalVideo.pause();
    }
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.project;
      const item = PROJECT_DATA[key];
      if (!item) return;

      const modalImg = document.getElementById('projectModalImg');
      const modalVideo = document.getElementById('projectModalVideo');
      const modalPosterTabs = document.getElementById('modalPosterTabs');

      if (modalPosterTabs) {
        modalPosterTabs.hidden = key !== 'poster';
      }

      if (key === 'motion' && modalVideo) {
        modalImg.hidden = true;
        modalVideo.hidden = false;
        modalVideo.currentTime = 0;
        modalVideo.play().catch(() => {});
      } else if (key === 'poster') {
        if (modalVideo) {
          modalVideo.pause();
          modalVideo.hidden = true;
        }
        const entry = POSTER_SERIES[activePosterKey] || POSTER_SERIES.calypso;
        modalImg.hidden = false;
        modalImg.src = entry.img;
        modalImg.alt = entry.alt;
      } else {
        if (modalVideo) {
          modalVideo.pause();
          modalVideo.hidden = true;
        }
        modalImg.hidden = false;
        modalImg.src = item.img;
        modalImg.alt = item.title;
      }

      const activeEntry = key === 'poster' ? POSTER_SERIES[activePosterKey] : null;
      document.getElementById('projectModalCat').textContent = item.cat;
      document.getElementById('projectModalTitle').textContent = activeEntry ? activeEntry.title : item.title;
      document.getElementById('projectModalDesc').textContent = activeEntry ? activeEntry.desc : item.desc;

      const toolsWrap = document.getElementById('projectModalTools');
      toolsWrap.innerHTML = item.tools.map((tool) => `<span>${tool}</span>`).join('');
      openModal(projectModal);
    });
  });

  ['openCvBtn', 'mobileCvBtn', 'aboutCvBtn', 'footerCvBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      document.getElementById('mobileNav')?.classList.remove('is-open');
      openModal(cvModal);
    });
  });

  document.getElementById('openContactModal')?.addEventListener('click', () => openModal(contactModal));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  document.getElementById('printCvBtn')?.addEventListener('click', () => {
    window.print();
  });

  // ----------------------------------------------------------
  // 9. EMAIL COPY, CONTACT FORM & MOBILE NAV
  // ----------------------------------------------------------
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('sarathmct15@gmail.com');
      const hint = document.getElementById('copyHint');
      if (hint) hint.textContent = 'Copied!';
      showToast('Copied sarathmct15@gmail.com to clipboard');
      setTimeout(() => {
        if (hint) hint.textContent = 'Copy';
      }, 2000);
    } catch {
      window.location.href = 'mailto:sarathmct15@gmail.com';
    }
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const brief = document.getElementById('projectBrief').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry: ${service} — from ${name}`);
    const body = encodeURIComponent(`Hi Sarath.M,\n\nMy name is ${name}.\n\nProject Brief:\n${brief}\n`);
    window.location.href = `mailto:sarathmct15@gmail.com?subject=${subject}&body=${body}`;
    closeAllModals();
    showToast('Opening your email client for sarathmct15@gmail.com');
  });

  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  mobileToggle?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Initialize preloader
  runPreloader();
})();
