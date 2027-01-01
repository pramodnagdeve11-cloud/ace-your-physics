/**
 * ACE YOUR PHYSICS - Main Application Script
 * 
 * ============================================================================
 * SOCIAL MEDIA & CONTACT CONFIGURATION (EDIT YOUR LINKS HERE)
 * Yahan aap apne Instagram, Facebook, Telegram aur WhatsApp links badal sakte hain.
 * ============================================================================
 */
window.AYP_SOCIAL = {
  // Apna YouTube channel link yahan daalein:
  youtube: 'https://www.youtube.com/@AceYourPhysics_3026',

  // Apna LinkedIn profile/page link yahan daalein:
  linkedin: 'https://www.linkedin.com/company/aceyourphysics/',

  // Apna Instagram profile link yahan daalein:
  instagram: 'https://www.instagram.com/aceyourphysics_3026',
  
  // Apna Facebook page link yahan daalein:
  facebook: 'https://facebook.com/aceyourphysics',
  
  // Apna Telegram channel ya group link yahan daalein:
  telegram: 'https://t.me/AceYourPhysics3026',
  
  // WhatsApp direct link:
  whatsapp: 'https://wa.me/919617445950?text=Hello%20Vikash%20Sir%2C%20I%20am%20interested%20in%20Ace%20Your%20Physics%20classes.'
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initSocialLinks();
  initNavbar();
  initCurriculumFilter();
  initBlogSection();
  initContactForm();
  initBookingModal();
  initFaqAccordion();
  initTestimonialsCarousel();
  initLightbox();
});

/**
 * Sync all social links with data-social attributes
 */
function initSocialLinks() {
  const config = window.AYP_SOCIAL;
  if (!config) return;
  document.querySelectorAll('[data-social]').forEach(el => {
    const platform = el.getAttribute('data-social');
    if (config[platform]) {
      el.href = config[platform];
    }
  });
}

/* ==========================================================================
   0. THEME TOGGLE (DARK / LIGHT MODE - SAFED / DARK THEME)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  if (!toggleBtns.length) return;

  function applyTheme(isLight) {
    if (isLight) {
      document.documentElement.classList.add('light-theme');
      document.body.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
      document.body.classList.remove('light-theme');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#f8fafc' : '#070c18');
    }

    toggleBtns.forEach(btn => {
      const icon = btn.querySelector('.theme-icon');
      const text = btn.querySelector('.theme-text');
      if (isLight) {
        if (icon) icon.textContent = '🌙';
        if (text) text.textContent = 'Dark';
        btn.setAttribute('title', 'Switch to Dark Mode');
        btn.setAttribute('aria-label', 'Switch to Dark Mode');
      } else {
        if (icon) icon.textContent = '☀️';
        if (text) text.textContent = 'Light';
        btn.setAttribute('title', 'Switch to Light Mode');
        btn.setAttribute('aria-label', 'Switch to Light Mode');
      }
    });

    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { isLight } }));
  }

  // Default to clean White / Light Mode; switch to Dark Mode when the user clicks the toggle button
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('ayp_theme');
  } catch (e) {}

  const isCurrentlyLight = savedTheme !== 'dark';
  applyTheme(isCurrentlyLight);

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const willBeLight = !document.body.classList.contains('light-theme');
      try {
        localStorage.setItem('ayp_theme', willBeLight ? 'light' : 'dark');
      } catch (err) {}
      applyTheme(willBeLight);
    });
  });
}

/* ==========================================================================
   1. NAVBAR & SCROLL EFFECTS
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('mobile-open');
    });

    // Close mobile nav on click of any link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });

    // Close when clicking outside header
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        navLinks.classList.remove('mobile-open');
      }
    });
  }
}

/* ==========================================================================
   2. CURRICULUM TABS & FILTERING
   ========================================================================== */
function initCurriculumFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const courseCards = document.querySelectorAll('.course-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      courseCards.forEach(card => {
        const categoryAttr = card.getAttribute('data-category') || '';
        const categories = categoryAttr.split(/\s+/);
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   4. FREE DEMO BOOKING MODAL & WHATSAPP GENERATOR
   ========================================================================== */
function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const openButtons = document.querySelectorAll('.open-demo-modal');
  const closeBtn = document.querySelector('.modal-close');
  const form = document.getElementById('demoBookingForm');

  if (!modal) return;

  function openModal(courseTitle = '') {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (courseTitle) {
      const notesField = document.getElementById('studentNotes');
      if (notesField && !notesField.value) {
        notesField.value = `Interested in: ${courseTitle}`;
      }
    }
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const course = btn.getAttribute('data-course-name') || '';
      openModal(course);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('studentName').value.trim();
      const phone = document.getElementById('studentPhone').value.trim();
      const grade = document.getElementById('studentGrade').value;
      const board = document.getElementById('studentBoard').value;
      const subject = document.getElementById('studentSubject').value;
      const slot = document.getElementById('preferredSlot').value;
      const notes = document.getElementById('studentNotes').value.trim();

      // Format WhatsApp Message
      const message = 
`Hello Sir, I want to book a Free 1-on-1 Demo Class with Vikash Hanwat at Ace Your Physics.
*Student Name:* ${name}
*Contact / WhatsApp:* ${phone}
*Curriculum / Board:* ${board}
*Class / Grade:* ${grade}
*Subject:* ${subject}
*Preferred Slot:* ${slot}
${notes ? `*Notes:* ${notes}` : ''}
Thank you!`;

      // Official WhatsApp Number: Pre-fill message
      const whatsappNumber = "919617445950"; // Primary booking contact line
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      // Show instant confirmation inside modal
      const modalContent = modal.querySelector('.modal-content');
      modalContent.innerHTML = `
        <div style="text-align: center; padding: 20px 10px;">
          <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); color: #10b981; display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 20px;">✓</div>
          <h3 class="modal-confirm-title" style="font-size: 1.6rem; margin-bottom: 12px;">Demo Class Request Received!</h3>
          <p class="modal-confirm-desc" style="font-size: 1rem; line-height: 1.6; max-width: 440px; margin: 0 auto 24px;">
            Thank you, <strong>${name}</strong>. Vikash Sir will personally contact you on <strong>${phone}</strong> within a few hours to confirm your 1-on-1 trial slot.
          </p>
          <div style="display: flex; flex-direction: column; gap: 12px; max-width: 360px; margin: 0 auto;">
            <a href="${waUrl}" target="_blank" class="btn btn-whatsapp" style="width: 100%;">
              <span>Connect Instantly on WhatsApp</span>
            </a>
            <button class="btn btn-secondary" onclick="window.location.reload()" style="width: 100%;">
              Back to Home
            </button>
          </div>
        </div>
      `;

      // Also trigger open in new tab
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 700);
    });
  }
}

/* ==========================================================================
   5. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   5. TOAST NOTIFICATIONS & LIGHTBOX
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      background: #1e293b;
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 12px 24px;
      border-radius: 9999px;
      font-size: 0.92rem;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0,0,0,0.4);
      z-index: 1000;
      opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
      pointer-events: none;
    `;
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
  }, 3200);
}

/* ==========================================================================
   7. IMAGE LIGHTBOX (STUDENT REVIEW CARDS & CURRICULUM OVERVIEW)
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxCloseBtn');
  const triggers = document.querySelectorAll('.open-lightbox-img');

  if (!lightbox || !lightboxImg) return;

  function openLightbox(src, title = '') {
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Review Card Preview';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxImg.src = '';
    }, 250);
  }

  triggers.forEach(el => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-img-src') || (el.querySelector('img') ? el.querySelector('img').src : '');
      const title = el.getAttribute('data-img-title') || '';
      if (src) openLightbox(src, title);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}


/* ==========================================================================
   8. DAILY PHYSICS BLOG (FILTERING & ARTICLE READER MODAL)
   ========================================================================== */
const BLOG_ARTICLES = {
  'spinning-top': {
    category: 'Concepts',
    readTime: '3 min read',
    title: "Why Doesn't a Spinning Top Fall Immediately?",
    paragraphs: [
      'When a top is stationary, gravity pulls down on its center of mass and creates a torque that immediately tips it over onto the table.',
      'When the top spins rapidly, it possesses a large angular momentum vector L pointing along its spin axis. Gravity still applies the same sideways torque τ, but remember Newton\'s rotational law: τ = dL/dt.',
      'Instead of pulling L straight downward, a perpendicular torque changes the direction of L sideways. That steady circular swing of the spin axis is called gyroscopic precession!'
    ],
    takeaway: 'Key Takeaway: Torque does not always rotate an object in the direction you push—it rotates the angular momentum vector L toward the direction of the torque.'
  },
  'gps-relativity': {
    category: 'Applications',
    readTime: '4 min read',
    title: "How GPS Satellites Use Einstein's Relativity Every Day",
    paragraphs: [
      'Your phone calculates location by measuring the tiny nanosecond delay of radio signals arriving from GPS satellites orbiting ~20,200 km above Earth.',
      'Because those satellites move at ~14,000 km/h, Special Relativity predicts their atomic clocks run slower by about 7 microseconds per day. Meanwhile, weaker gravity at high altitude causes General Relativity to speed them up by about 45 microseconds per day.',
      'Combined, satellite clocks gain roughly 38 microseconds every single day! Without relativistic correction, GPS errors would drift by over 10 km daily.'
    ],
    takeaway: 'Key Takeaway: Relativity is not just abstract textbook math—your daily maps and navigation depend directly on relativistic time corrections.'
  },
  'kinematics-sheet': {
    category: 'Resources',
    readTime: '5 min read',
    title: 'High-Yield Kinematics & Newton\'s Laws Formula Sheet',
    paragraphs: [
      'For constant acceleration along a straight line, master the three core equations: v = u + at, s = ut + ½at², and v² = u² + 2as—and always draw a clear positive axis before plugging in signs.',
      'For 2D projectile motion, separate horizontal (ax = 0, constant velocity) and vertical (ay = −g) motion. Both axes share one bridge variable: time of flight (t).',
      'For Newton\'s Laws, draw an isolated Free-Body Diagram (FBD) first, split angled forces along and perpendicular to the incline or acceleration axis, and write ΣF = ma strictly for one direction at a time.'
    ],
    takeaway: 'Key Takeaway: Over 80% of Mechanics exam errors come from inconsistent sign conventions or skipping Free-Body Diagrams—not from forgetting formulas.'
  },
  'lenz-law': {
    category: 'Concepts',
    readTime: '3 min read',
    title: "Understanding Lenz's Law Without Memorizing",
    paragraphs: [
      'Lenz\'s Law states that an induced current always flows in a direction that opposes the change in magnetic flux that produced it—often shown by the minus sign in Faraday\'s Law: ε = −dΦ/dt.',
      'Think of it as nature\'s conservation of energy! If the induced current helped the approaching magnet instead of opposing it, the magnet would accelerate faster by itself, generating infinite energy for free—which is impossible.',
      'To find direction quickly: (1) check whether magnetic flux through the loop is increasing or decreasing, (2) create an induced field that fights that change, and (3) curl your right-hand fingers to read the induced current direction.'
    ],
    takeaway: 'Key Takeaway: Lenz\'s Law is simply conservation of energy applied to electromagnetism—nature always resists sudden flux changes.'
  }
};

function initBlogSection() {
  const filterBtns = document.querySelectorAll('.blog-filter-btn');
  const cards = document.querySelectorAll('.blog-card');
  const modal = document.getElementById('blogModal');
  const closeBtn = document.getElementById('blogModalClose');
  const categoryEl = document.getElementById('blogModalCategory');
  const titleEl = document.getElementById('blogModalTitle');
  const bodyEl = document.getElementById('blogModalBody');
  const askBtn = document.getElementById('blogAskWhatsApp');

  if (filterBtns.length && cards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-blog-filter');
        cards.forEach(card => {
          const cat = card.getAttribute('data-blog-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  if (!modal) return;

  function openArticle(id) {
    const article = BLOG_ARTICLES[id];
    if (!article) return;

    if (categoryEl) categoryEl.textContent = `${article.category} · ${article.readTime}`;
    if (titleEl) titleEl.textContent = article.title;
    if (bodyEl) {
      bodyEl.innerHTML =
        article.paragraphs.map(p => `<p>${p}</p>`).join('') +
        `<div class="blog-takeaway-box">${article.takeaway}</div>`;
    }
    if (askBtn) {
      const msg = `Hello Vikash Sir, I read your Daily Physics Blog article "${article.title}" and would like to discuss it / book a 1-on-1 class.`;
      askBtn.href = `https://wa.me/919617445950?text=${encodeURIComponent(msg)}`;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeArticle() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-article-id');
      if (id) openArticle(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeArticle);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeArticle();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeArticle();
    }
  });
}

/* ==========================================================================
   9. CONTACT & CONSULTATION ENQUIRY FORM (#contactForm)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = (document.getElementById('contactName')?.value || '').trim();
    const phone = (document.getElementById('contactPhone')?.value || '').trim();
    const grade = (document.getElementById('contactGrade')?.value || '').trim();
    const message = (document.getElementById('contactMessage')?.value || '').trim();

    if (!name || !phone) {
      showToast('Please enter your name and WhatsApp / phone number.');
      return;
    }

    const lines = [
      'Hello Vikash Sir! I would like to book a Free 1:1 Physics Consultation.',
      `Name: ${name}`,
      `Contact: ${phone}`,
      grade ? `Class / Board: ${grade}` : '',
      message ? `Message / Topics: ${message}` : ''
    ].filter(Boolean);

    const url = `https://wa.me/919617445950?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Redirecting to WhatsApp to confirm your consultation!');
    form.reset();
  });
}

/* ==========================================================================
   10. TESTIMONIALS SLIDING CAROUSEL (#testimonialCarousel)
   ========================================================================== */
function initTestimonialsCarousel() {
  const carousel = document.getElementById('testimonialCarousel');
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');

  if (!carousel || !track || !dotsWrap) return;
  const slides = Array.from(track.querySelectorAll('.ayp-testimonial-slide'));
  if (!slides.length) return;

  let current = 0;
  let timer = null;
  let touchStartX = 0;
  let touchDeltaX = 0;

  // Build pagination dots
  dotsWrap.innerHTML = '';
  const dots = slides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'ayp-carousel-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show review ${idx + 1} of ${slides.length}`);
    dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => {
      goTo(idx);
      restartAutoPlay();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => {
      const isActive = i === current;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  function stopAutoPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goTo(current - 1);
      restartAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goTo(current + 1);
      restartAutoPlay();
    });
  }

  // Pause autoplay while interacting
  carousel.addEventListener('mouseenter', stopAutoPlay);
  carousel.addEventListener('mouseleave', startAutoPlay);
  carousel.addEventListener('focusin', stopAutoPlay);
  carousel.addEventListener('focusout', startAutoPlay);

  // Mobile touch swipe support
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchDeltaX = 0;
    stopAutoPlay();
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    touchDeltaX = e.touches[0].clientX - touchStartX;
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (Math.abs(touchDeltaX) > 45) {
      if (touchDeltaX < 0) goTo(current + 1);
      else goTo(current - 1);
    }
    touchDeltaX = 0;
    startAutoPlay();
  }, { passive: true });

  goTo(0);
  startAutoPlay();
}
