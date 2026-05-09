/* =============================================
   DAVID'S RESTAURANT — Main JavaScript
   ============================================= */

/* ---- Smart Hours Banner ---- */
function updateHoursBanner() {
  const banner = document.getElementById('hours-banner');
  if (!banner) return;

  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ..., 5=Fri, 6=Sat
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeVal = hour * 60 + minute;

  if (day === 6) {
    // Saturday - Closed for Shabbat
    banner.className = 'hours-banner closed';
    banner.innerHTML = '<span class="banner-icon">🕍</span> Closed for Shabbat — Reopening Sunday at 10:30AM';
  } else if (day === 5) {
    // Friday - closes at 2PM
    const closingTime = 14 * 60; // 2:00 PM
    const openingTime = 10 * 60; // 10:00 AM
    if (timeVal >= openingTime && timeVal < closingTime) {
      banner.className = 'hours-banner friday';
      banner.innerHTML = '<span class="banner-icon">⏰</span> Closing today at 2PM — <a href="https://www.ubereats.com/store/davids-restaurant/U0o1XVDQXSG1w0vltWNvYw" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;font-weight:700;">Order now before we close</a>';
    } else if (timeVal >= closingTime) {
      banner.className = 'hours-banner closed';
      banner.innerHTML = '<span class="banner-icon">🌙</span> Closed for today — Reopening Sunday at 10:30AM';
    } else {
      banner.className = 'hours-banner friday';
      banner.innerHTML = '<span class="banner-icon">⏰</span> Opening today at 10AM — Closes at 2PM';
    }
  } else {
    // Mon-Thu, Sun - open 10:30AM-10PM
    const openingTime = 10 * 60 + 30;
    const closingTime = 22 * 60;
    if (timeVal >= openingTime && timeVal < closingTime) {
      banner.className = 'hours-banner open';
      banner.innerHTML = '<span class="banner-icon">✅</span> Open Now — Dine In, Takeout or Delivery Available';
    } else if (timeVal < openingTime) {
      banner.className = 'hours-banner open';
      banner.innerHTML = `<span class="banner-icon">🕐</span> Opening today at 10:30AM — <a href="https://www.ubereats.com/store/davids-restaurant/U0o1XVDQXSG1w0vltWNvYw" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;font-weight:700;">Order online now</a>`;
    } else {
      banner.className = 'hours-banner closed';
      banner.innerHTML = '<span class="banner-icon">🌙</span> Closed for tonight — Back tomorrow at 10:30AM';
    }
  }
}

/* ---- Navbar scroll effect ---- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  function onScroll() {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- Mobile hamburger menu ---- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });
}

/* ---- Active nav link ---- */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---- Smooth scroll for hero arrow ---- */
function initScrollArrow() {
  const arrow = document.querySelector('.scroll-arrow');
  if (!arrow) return;
  arrow.addEventListener('click', () => {
    const target = document.querySelector('.badges-section') || document.querySelector('main section:nth-child(2)');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
}

/* ---- Menu sidebar active state ---- */
function initMenuSidebar() {
  const sidebar = document.querySelector('.sidebar-nav');
  const tabs = document.querySelector('.menu-tabs-mobile');
  if (!sidebar && !tabs) return;

  const sections = document.querySelectorAll('.menu-section');
  if (!sections.length) return;

  function getActive() {
    const offset = 180;
    let active = sections[0];
    sections.forEach(s => {
      if (s.getBoundingClientRect().top < offset) active = s;
    });
    return active.id;
  }

  function updateActive() {
    const id = getActive();
    document.querySelectorAll('.sidebar-nav a, .tab-btn').forEach(el => {
      const target = el.getAttribute('href')?.replace('#', '') || el.dataset.target;
      el.classList.toggle('active', target === id);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();

  // Tab click handler for mobile
  if (tabs) {
    tabs.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
}

/* ---- Gallery lightbox ---- */
function initGallery() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ---- Form submission (demo) ---- */
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    const successEl = form.querySelector('.form-success');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        if (successEl) {
          successEl.style.display = 'block';
          successEl.textContent = form.dataset.form === 'reservation'
            ? '✓ Reservation request sent! We\'ll call to confirm shortly.'
            : '✓ Catering inquiry sent! We\'ll be in touch within 24 hours.';
        }
        btn.textContent = 'Submit';
        btn.disabled = false;
        form.reset();
        setTimeout(() => { if (successEl) successEl.style.display = 'none'; }, 5000);
      }, 1000);
    });
  });
}

/* ---- Intersection Observer for subtle entrance animations ---- */
function initAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.badge-card, .dish-card, .review-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  updateHoursBanner();
  initNavbar();
  initMobileMenu();
  setActiveNavLink();
  initScrollArrow();
  initMenuSidebar();
  initGallery();
  initForms();
  initAnimations();
});
