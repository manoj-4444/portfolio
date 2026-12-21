/* ==========================================================================
   MANOJ — 3D PERSONAL PORTFOLIO INTERACTIVE SCRIPT
   Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  /* ==================== 1. BESPOKE SVG PLACEHOLDER ARTWORKS ==================== */
  const toSvgDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;

  const PROFILE_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 440" width="420" height="440">
      <rect width="420" height="440" fill="#D3D3D3"/>
      <g stroke="#FFFFFF" stroke-width="2" opacity="0.65">
        <line x1="0" y1="88" x2="420" y2="88"/>
        <line x1="0" y1="176" x2="420" y2="176"/>
        <line x1="0" y1="264" x2="420" y2="264"/>
        <line x1="0" y1="352" x2="420" y2="352"/>
        <line x1="105" y1="0" x2="105" y2="440"/>
        <line x1="210" y1="0" x2="210" y2="440"/>
        <line x1="315" y1="0" x2="315" y2="440"/>
      </g>
      <circle cx="210" cy="200" r="134" fill="#E53935" stroke="#FFFFFF" stroke-width="6"/>
      <circle cx="318" cy="108" r="24" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
      <path d="M110 385 C110 295 310 295 310 385 Z" fill="#000000" stroke="#FFFFFF" stroke-width="5"/>
      <rect x="186" y="248" width="48" height="46" rx="14" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
      <circle cx="210" cy="186" r="64" fill="#FFFFFF" stroke="#000000" stroke-width="5"/>
      <path d="M148 176 C150 120 270 116 274 176 C255 152 175 152 148 176 Z" fill="#000000"/>
      <circle cx="187" cy="190" r="6" fill="#000000"/>
      <circle cx="233" cy="190" r="6" fill="#000000"/>
      <path d="M192 215 Q210 230 228 215" fill="none" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(64, 62)">
        <rect width="74" height="32" rx="16" fill="#000000" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="37" y="21" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="13">UI / UX</text>
      </g>
      <g transform="translate(274, 336)">
        <rect width="98" height="34" rx="17" fill="#E53935" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="49" y="22" text-anchor="middle" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="13">MANOJ</text>
      </g>
    </svg>
  `;

  const PROJECT_ART = {
    verve: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <rect x="28" y="28" width="584" height="364" rx="22" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <g stroke="#D3D3D3" stroke-width="1.5">
          <line x1="28" y1="140" x2="612" y2="140"/>
          <line x1="28" y1="280" x2="612" y2="280"/>
          <line x1="220" y1="28" x2="220" y2="392"/>
          <line x1="420" y1="28" x2="420" y2="392"/>
        </g>
        <circle cx="220" cy="210" r="92" fill="#E53935" stroke="#000000" stroke-width="5"/>
        <polygon points="182,168 220,258 258,168 238,168 220,218 202,168" fill="#FFFFFF" stroke="#000000" stroke-width="3"/>
        <rect x="348" y="114" width="218" height="48" rx="10" fill="#000000"/>
        <text x="457" y="145" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="22" letter-spacing="4">VERVE</text>
        <rect x="348" y="182" width="66" height="66" rx="12" fill="#E53935" stroke="#000000" stroke-width="3"/>
        <rect x="424" y="182" width="66" height="66" rx="12" fill="#D3D3D3" stroke="#000000" stroke-width="3"/>
        <rect x="500" y="182" width="66" height="66" rx="12" fill="#000000"/>
        <rect x="348" y="268" width="218" height="16" rx="8" fill="#D3D3D3"/>
        <rect x="348" y="294" width="154" height="14" rx="7" fill="#000000"/>
      </svg>
    `,
    pulsepay: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <rect x="118" y="34" width="190" height="352" rx="28" fill="#000000" stroke="#FFFFFF" stroke-width="5"/>
        <rect x="132" y="54" width="162" height="312" rx="18" fill="#FFFFFF"/>
        <rect x="144" y="74" width="138" height="84" rx="14" fill="#E53935" stroke="#000000" stroke-width="3"/>
        <text x="158" y="106" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="13">BALANCE</text>
        <text x="158" y="136" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="22">$4,820</text>
        <rect x="144" y="172" width="64" height="34" rx="10" fill="#000000"/>
        <rect x="218" y="172" width="64" height="34" rx="10" fill="#D3D3D3" stroke="#000000" stroke-width="2"/>
        <rect x="144" y="222" width="138" height="28" rx="8" fill="#D3D3D3"/>
        <rect x="144" y="260" width="138" height="28" rx="8" fill="#D3D3D3"/>
        <rect x="144" y="298" width="138" height="28" rx="8" fill="#E53935"/>
        <rect x="344" y="76" width="218" height="268" rx="22" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <circle cx="453" cy="148" r="44" fill="#E53935" stroke="#000000" stroke-width="4"/>
        <path d="M435 148 L448 161 L473 136" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="378" y="214" width="150" height="18" rx="9" fill="#000000"/>
        <rect x="396" y="244" width="114" height="14" rx="7" fill="#D3D3D3"/>
        <rect x="392" y="280" width="122" height="36" rx="18" fill="#E53935" stroke="#000000" stroke-width="3"/>
      </svg>
    `,
    kala: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <rect x="44" y="36" width="276" height="348" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <rect x="320" y="36" width="276" height="348" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <text x="68" y="102" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="44">KALA</text>
        <rect x="68" y="120" width="228" height="156" fill="#E53935" stroke="#000000" stroke-width="3"/>
        <circle cx="182" cy="198" r="48" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <rect x="68" y="294" width="228" height="12" fill="#000000"/>
        <rect x="68" y="316" width="184" height="10" fill="#D3D3D3"/>
        <rect x="68" y="336" width="210" height="10" fill="#D3D3D3"/>
        <rect x="348" y="64" width="104" height="140" fill="#000000"/>
        <text x="400" y="148" text-anchor="middle" fill="#E53935" font-family="Arial, sans-serif" font-weight="800" font-size="48">04</text>
        <rect x="468" y="64" width="100" height="14" fill="#000000"/>
        <rect x="468" y="88" width="100" height="10" fill="#D3D3D3"/>
        <rect x="468" y="108" width="84" height="10" fill="#D3D3D3"/>
        <rect x="468" y="128" width="94" height="10" fill="#D3D3D3"/>
        <rect x="348" y="226" width="220" height="128" fill="#D3D3D3" stroke="#000000" stroke-width="3"/>
        <polygon points="374,334 446,252 512,334" fill="#E53935" stroke="#000000" stroke-width="3"/>
      </svg>
    `,
    aura: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <rect x="36" y="34" width="568" height="352" rx="20" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <rect x="36" y="34" width="568" height="44" rx="18" fill="#000000"/>
        <circle cx="66" cy="56" r="8" fill="#E53935"/>
        <circle cx="92" cy="56" r="8" fill="#FFFFFF"/>
        <circle cx="118" cy="56" r="8" fill="#D3D3D3"/>
        <rect x="64" y="102" width="154" height="118" rx="14" fill="#E53935" stroke="#000000" stroke-width="3"/>
        <rect x="242" y="102" width="154" height="118" rx="14" fill="#D3D3D3" stroke="#000000" stroke-width="3"/>
        <rect x="420" y="102" width="154" height="118" rx="14" fill="#000000"/>
        <rect x="84" y="130" width="114" height="18" rx="9" fill="#FFFFFF"/>
        <rect x="84" y="164" width="84" height="32" rx="16" fill="#000000"/>
        <rect x="262" y="130" width="114" height="18" rx="9" fill="#000000"/>
        <rect x="262" y="164" width="90" height="32" rx="16" fill="#E53935" stroke="#000000" stroke-width="2.5"/>
        <rect x="440" y="130" width="114" height="18" rx="9" fill="#E53935"/>
        <rect x="440" y="164" width="96" height="32" rx="16" fill="#FFFFFF"/>
        <rect x="64" y="244" width="510" height="112" rx="16" fill="#D3D3D3" stroke="#000000" stroke-width="3"/>
        <rect x="88" y="272" width="140" height="22" rx="11" fill="#E53935" stroke="#000000" stroke-width="2.5"/>
        <rect x="246" y="272" width="140" height="22" rx="11" fill="#FFFFFF" stroke="#000000" stroke-width="2.5"/>
        <rect x="404" y="272" width="140" height="22" rx="11" fill="#000000"/>
        <rect x="88" y="312" width="456" height="16" rx="8" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
      </svg>
    `,
    terraroast: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <polygon points="196,60 444,60 474,366 166,366" fill="#000000" stroke="#FFFFFF" stroke-width="5"/>
        <rect x="218" y="108" width="204" height="214" rx="16" fill="#E53935" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="320" cy="186" r="46" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>
        <path d="M300 188 C306 160 334 160 340 188 C326 206 314 206 300 188 Z" fill="#000000"/>
        <path d="M320 164 Q326 186 320 206" fill="none" stroke="#E53935" stroke-width="4"/>
        <text x="320" y="268" text-anchor="middle" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="22" letter-spacing="2">TERRAROAST</text>
        <rect x="256" y="284" width="128" height="22" rx="11" fill="#FFFFFF"/>
        <text x="320" y="299" text-anchor="middle" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="11">SINGLE ORIGIN</text>
      </svg>
    `,
    visionguard: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
        <rect width="640" height="420" fill="#D3D3D3"/>
        <rect x="34" y="34" width="572" height="352" rx="22" fill="#000000" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="58" y="58" width="320" height="304" rx="16" fill="#181818" stroke="#FFFFFF" stroke-width="2"/>
        <ellipse cx="218" cy="204" rx="92" ry="110" fill="none" stroke="#E53935" stroke-width="4" stroke-dasharray="10 6"/>
        <rect x="148" y="168" width="54" height="30" rx="15" fill="none" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="234" y="168" width="54" height="30" rx="15" fill="none" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="175" cy="183" r="6" fill="#E53935"/>
        <circle cx="261" cy="183" r="6" fill="#E53935"/>
        <rect x="400" y="58" width="180" height="92" rx="14" fill="#E53935" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="418" y="88" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="13">EAR METRIC</text>
        <text x="418" y="128" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="30">0.31 OK</text>
        <rect x="400" y="168" width="180" height="86" rx="14" fill="#FFFFFF"/>
        <text x="418" y="198" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="13">HEAD POSE</text>
        <text x="418" y="232" fill="#E53935" font-family="Arial, sans-serif" font-weight="800" font-size="24">ALIGNED</text>
        <rect x="400" y="272" width="180" height="90" rx="14" fill="#D3D3D3"/>
        <text x="418" y="304" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="13">2-OF-3 RULE</text>
        <text x="418" y="338" fill="#000000" font-family="Arial, sans-serif" font-weight="800" font-size="22">ACTIVE</text>
      </svg>
    `,
  };

  // Hydrate all <img> elements with crisp SVG data URIs
  const profileImg = document.getElementById('profile-avatar-img');
  if (profileImg) {
    profileImg.src = toSvgDataUri(PROFILE_SVG);
  }

  document.querySelectorAll('img[data-art]').forEach((img) => {
    const key = img.dataset.art;
    if (PROJECT_ART[key]) {
      img.src = toSvgDataUri(PROJECT_ART[key]);
    }
  });

  /* ==================== 2. PROJECT CASE STUDY DATA ==================== */
  const PROJECT_DETAILS = {
    verve: {
      category: 'Brand Identity • Graphic Design',
      title: 'Verve — Brand Identity & Logo System',
      summary:
        'A cohesive visual identity built around geometric precision, high-contrast black-and-vermilion color blocking, and adaptable brand marks for both digital interfaces and physical stationery.',
      approach:
        'Started with thumbnail sketching and golden-ratio grid construction in Adobe Illustrator. Refined negative space inside the monogram so it scales cleanly from 16px favicons up to large-format posters.',
      deliverables: [
        'Primary & secondary geometric logo marks',
        'Typography pairing & spacing specifications',
        'Business cards, letterheads & social banners',
        'Print-ready CMYK & digital RGB brand kit',
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Brand Guidelines', 'Typography'],
      art: 'verve',
    },
    pulsepay: {
      category: 'Mobile Product • UI/UX Design',
      title: 'PulsePay — Mobile Fintech App UI/UX',
      summary:
        'A clean mobile wallet and instant-transfer experience designed to reduce cognitive load during quick everyday payments while keeping balances and transaction status unmistakably clear.',
      approach:
        'Mapped primary user flows (balance check, quick transfer, confirmation) into low-fidelity wireframes, then built a bold high-contrast UI system featuring strong visual anchors and clear status feedback.',
      deliverables: [
        'End-to-end onboarding & transfer user flows',
        'Interactive high-fidelity mobile screens',
        'Reusable card, keypad & badge components',
        'Micro-interaction & error-state specs',
      ],
      tools: ['Figma', 'User Flows', 'Design Systems', 'Prototyping'],
      art: 'pulsepay',
    },
    kala: {
      category: 'Editorial & Print • Graphic Design',
      title: 'Kala — Architectural Magazine Spread',
      summary:
        'A 16-page editorial design concept celebrating South Indian modernism through Swiss International typography, bold red focal panels, and structured multi-column photography.',
      approach:
        'Established a modular 12-column baseline grid in Adobe InDesign. Paired oversized sans-serif headlines with generous whitespace and color-graded imagery retouched in Photoshop.',
      deliverables: [
        '12-column editorial master templates',
        'Cover system & typographic hierarchy',
        'Photo retouching & duotone treatment',
        'Pre-press PDF/X-1a print package',
      ],
      tools: ['Adobe InDesign', 'Adobe Photoshop', 'Editorial Grid', 'Print Production'],
      art: 'kala',
    },
    aura: {
      category: 'UI Systems & Code • Web Design',
      title: 'Aura — Modular UI & Web Component Kit',
      summary:
        'A design-to-code component system bridging Figma tokens and semantic HTML5/CSS3/JS components with built-in 3D hover depth and keyboard accessibility.',
      approach:
        'Defined strict color tokens, spacing scales, and interactive button states before coding clean, dependency-free components with hardware-accelerated CSS transitions.',
      deliverables: [
        'Design tokens (color, radius, elevation, type)',
        'Responsive grid & card component library',
        'Accessible modal, tab & form patterns',
        'Vanilla JS state & tilt interaction helpers',
      ],
      tools: ['Figma', 'HTML5', 'CSS3 3D', 'Vanilla JavaScript'],
      art: 'aura',
    },
    terraroast: {
      category: 'Packaging & Branding • Graphic Design',
      title: 'TerraRoast — Artisanal Coffee Packaging',
      summary:
        'Tactile packaging and visual storytelling for a small-batch coffee roaster, blending a custom bean emblem with crisp roast-profile badges and launch visuals.',
      approach:
        'Created custom vector illustrations in Illustrator and tested label legibility across matte black pouches and bright vermilion sleeves using realistic Photoshop mockups.',
      deliverables: [
        'Custom coffee crest & vector badge set',
        '250g & 500g bag dieline artwork',
        'Origin & roast-level typographic system',
        'E-commerce & social launch graphics',
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Packaging Dielines', 'Mockups'],
      art: 'terraroast',
    },
    visionguard: {
      category: 'HMI & Real-Time UI • Case Study',
      title: 'VisionGuard — Driver Alertness HUD UI',
      summary:
        'Designed a distraction-free heads-up monitoring interface paired with a real-time Python/OpenCV driver drowsiness detection system using EAR, Head Pose, and Blink Rate cues.',
      approach:
        'Combined CLAHE low-light facial preprocessing and a 2-of-3 multi-cue decision rule with high-contrast cockpit indicators so alerts remain immediately scannable without overwhelming the driver.',
      deliverables: [
        'Real-time telemetry HUD layout & color states',
        'EAR, Head Pose & Blink Rate visual gauges',
        'Low-light contrast optimization (CLAHE)',
        '2-of-3 multi-cue false-alarm reduction UI',
      ],
      tools: ['UI/UX Design', 'Python', 'OpenCV & Dlib', 'Visual Systems'],
      art: 'visionguard',
    },
  };

  /* ==================== 3. STICKY NAV & MOBILE MENU ==================== */
  const siteHeader = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('section[data-observe]'));

  const closeMobileMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  // Highlight active navigation link while scrolling
  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.05,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  window.addEventListener(
    'scroll',
    () => {
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
      }

      // Ensure Contact highlights when scrolled to the bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveNav('contact');
      }
    },
    { passive: true }
  );

  /* ==================== 4. HERO ROTATING WORD & PARALLAX ==================== */
  const rotatingWordEl = document.getElementById('rotating-word');
  const heroPhrases = ['3D Interfaces', 'Brand Systems', 'Visual Stories', 'UI/UX Products'];
  let phraseIdx = 0;

  if (rotatingWordEl && !prefersReducedMotion) {
    setInterval(() => {
      rotatingWordEl.classList.add('is-changing');
      setTimeout(() => {
        phraseIdx = (phraseIdx + 1) % heroPhrases.length;
        rotatingWordEl.textContent = heroPhrases[phraseIdx];
        rotatingWordEl.classList.remove('is-changing');
      }, 280);
    }, 3000);
  }

  // Subtle GPU-friendly parallax on hero 3D objects
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallaxItems.length > 0 && !prefersReducedMotion) {
    let rafParallax = null;
    let latestScrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;

    const renderParallax = () => {
      rafParallax = null;
      parallaxItems.forEach((item) => {
        const speed = parseFloat(item.dataset.parallax) || 0.1;
        const yOffset = latestScrollY * speed;
        const xOffset = pointerX * speed * 90;
        const yMouse = pointerY * speed * 90;
        item.style.transform = `translate3d(${xOffset.toFixed(1)}px, ${(yOffset + yMouse).toFixed(1)}px, 0)`;
      });
    };

    const requestParallax = () => {
      if (!rafParallax) {
        rafParallax = requestAnimationFrame(renderParallax);
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        latestScrollY = window.scrollY;
        requestParallax();
      },
      { passive: true }
    );

    if (!isTouchDevice) {
      const heroSection = document.getElementById('home');
      heroSection?.addEventListener(
        'mousemove',
        (event) => {
          const rect = heroSection.getBoundingClientRect();
          pointerX = (event.clientX - rect.left) / rect.width - 0.5;
          pointerY = (event.clientY - rect.top) / rect.height - 0.5;
          requestParallax();
        },
        { passive: true }
      );
    }
  }

  /* ==================== 5. MOUSE-FOLLOWING 3D TILT CARDS ==================== */
  if (!prefersReducedMotion && !isTouchDevice) {
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach((card) => {
      const maxTilt = parseFloat(card.dataset.tiltMax) || 10;
      let rafId = null;

      card.addEventListener('mouseenter', () => {
        card.classList.remove('is-resetting');
      });

      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width;
        const relY = (event.clientY - rect.top) / rect.height;

        const rotateY = (relX - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - relY) * maxTilt * 2;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.classList.add('is-resetting');
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /* ==================== 6. SCROLL REVEAL & SKILL BARS ==================== */
  const revealItems = document.querySelectorAll('.reveal-on-scroll');

  const animateSkillBarsInside = (container) => {
    container.querySelectorAll('.bar-fill[data-width]').forEach((bar) => {
      bar.style.width = bar.dataset.width;
    });
  };

  if (prefersReducedMotion) {
    revealItems.forEach((el) => {
      el.classList.add('is-visible');
      animateSkillBarsInside(el);
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            animateSkillBarsInside(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ==================== 7. PROJECT CATEGORY FILTERING ==================== */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card-3d'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ==================== 8. MODALS (PROJECT DETAILS & RESUME) ==================== */
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalApproach = document.getElementById('modal-approach');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalTools = document.getElementById('modal-tools');

  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtn = document.getElementById('open-resume-modal');
  const closeResumeBtn = document.getElementById('resume-modal-close');
  const printResumeBtn = document.getElementById('print-resume-btn');

  let lastFocusedTrigger = null;

  const openModal = (modalEl, triggerEl) => {
    if (!modalEl) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('.modal-close');
    closeBtn?.focus();
  };

  const closeModal = (modalEl) => {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.project;
      const data = PROJECT_DETAILS[id];
      if (!data || !projectModal) return;

      modalImg.src = toSvgDataUri(PROJECT_ART[data.art]);
      modalImg.alt = `${data.title} visual mockup`;
      modalCat.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalApproach.textContent = data.approach;

      modalDeliverables.innerHTML = '';
      data.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalDeliverables.appendChild(li);
      });

      modalTools.innerHTML = '';
      data.tools.forEach((tool) => {
        const span = document.createElement('span');
        span.textContent = tool;
        modalTools.appendChild(span);
      });

      openModal(projectModal, btn);
    });
  });

  modalCloseBtn?.addEventListener('click', () => closeModal(projectModal));
  projectModal?.addEventListener('click', (event) => {
    if (event.target === projectModal) closeModal(projectModal);
  });

  openResumeBtn?.addEventListener('click', () => openModal(resumeModal, openResumeBtn));
  closeResumeBtn?.addEventListener('click', () => closeModal(resumeModal));
  resumeModal?.addEventListener('click', (event) => {
    if (event.target === resumeModal) closeModal(resumeModal);
  });

  printResumeBtn?.addEventListener('click', () => {
    window.print();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
      closeModal(projectModal);
      closeModal(resumeModal);
    }
  });

  /* ==================== 9. CONTACT FORM VALIDATION ==================== */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const formStatus = document.getElementById('form-status');

  const setFieldError = (input, errorEl, msg) => {
    errorEl.textContent = msg;
    input.classList.toggle('is-invalid', Boolean(msg));
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, errorEmail, 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, 'Please enter a message of at least 10 characters.');
        isValid = false;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      if (!isValid) {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
        return;
      }

      formStatus.className = 'form-status is-success';
      formStatus.textContent = `Thanks, ${nameVal}! Your message has been prepared. You can also reach Manoj directly at manojmm4493@gmail.com.`;
      contactForm.reset();
    });
  }

  /* ==================== 10. FOOTER YEAR ==================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
