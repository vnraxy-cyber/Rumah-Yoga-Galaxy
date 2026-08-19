/* =========================================================
   RUMAH YOGA GALAXY — script.js
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Set active nav link ---------- */
  (function setActiveNav() {
    var current = (location.pathname.split('/').pop() || 'index.html');
    if (current === '') current = 'index.html';
    document.querySelectorAll('.nav-menu a[data-page]').forEach(function (link) {
      if (link.getAttribute('data-page') === current) {
        link.classList.add('active');
      }
    });
  })();

  /* ---------- Sticky navbar shadow ---------- */
  var navbar = document.querySelector('.navbar');
  function handleScrollShadow() {
    if (!navbar) return;
    if (window.scrollY > 8) navbar.classList.add('is-scrolled');
    else navbar.classList.remove('is-scrolled');
  }
  handleScrollShadow();
  window.addEventListener('scroll', handleScrollShadow, { passive: true });

  /* ---------- Mobile hamburger menu ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Fade-up reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Image fallback ---------- */
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.src !== img.getAttribute('data-fallback')) {
        img.src = img.getAttribute('data-fallback');
      }
    }, { once: true });
  });

  /* =========================================================
     TRIAL CLASS MODAL
     ========================================================= */
  var modalOverlay = document.getElementById('trialModal');
  var modalOpenBtns = document.querySelectorAll('[data-open-trial]');
  var modalCloseBtns = modalOverlay ? modalOverlay.querySelectorAll('[data-close-trial]') : [];
  var trialForm = document.getElementById('trialForm');
  var trialFormWrap = document.getElementById('trialFormWrap');
  var trialSuccess = document.getElementById('trialSuccess');

  function openModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (trialFormWrap) trialFormWrap.style.display = 'block';
    if (trialSuccess) trialSuccess.style.display = 'none';
    if (trialForm) trialForm.reset();
  }
  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  modalOpenBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  });
  modalCloseBtns.forEach(function (btn) { btn.addEventListener('click', closeModal); });
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('is-open')) closeModal();
  });

  if (trialForm) {
    trialForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(trialForm)) return;
      if (trialFormWrap) trialFormWrap.style.display = 'none';
      if (trialSuccess) trialSuccess.style.display = 'block';
    });
  }

  /* =========================================================
     GENERIC FORM VALIDATION (trial + contact)
     ========================================================= */
  function validateForm(form) {
    var valid = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      var group = field.closest('.form-group') || field.parentElement;
      var value = field.value.trim();
      var fieldValid = true;

      if (!value) fieldValid = false;
      if (fieldValid && field.type === 'email') {
        var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        fieldValid = emailRe.test(value);
      }
      if (fieldValid && field.hasAttribute('data-phone')) {
        var phoneRe = /^[0-9+\-\s]{8,16}$/;
        fieldValid = phoneRe.test(value);
      }
      if (!fieldValid) {
        valid = false;
        if (group) group.classList.add('invalid');
      } else if (group) {
        group.classList.remove('invalid');
      }
    });
    return valid;
  }

  document.querySelectorAll('form[data-live-validate]').forEach(function (form) {
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('blur', function () { validateForm(form); });
      field.addEventListener('input', function () {
        var group = field.closest('.form-group');
        if (group && group.classList.contains('invalid')) validateForm(form);
      });
    });
  });

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById('contactForm');
  var contactSuccess = document.getElementById('contactSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(contactForm)) return;
      contactForm.style.display = 'none';
      if (contactSuccess) contactSuccess.style.display = 'block';
    });
  }

  /* =========================================================
     FAQ ACCORDION
     ========================================================= */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;
    question.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-answer').style.maxHeight = null;
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* =========================================================
     CLASS FILTER (kelas.html)
     ========================================================= */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var filterCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var category = btn.getAttribute('data-filter');
        filterCards.forEach(function (card) {
          var cats = (card.getAttribute('data-category') || '').split(' ');
          if (category === 'all' || cats.indexOf(category) !== -1) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* =========================================================
     SCHEDULE TABS (jadwal.html)
     ========================================================= */
  var scheduleTabs = document.querySelectorAll('.schedule-tab');
  var scheduleDays = document.querySelectorAll('[data-day]');
  if (scheduleTabs.length && scheduleDays.length) {
    scheduleTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        scheduleTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var day = tab.getAttribute('data-day-target');
        scheduleDays.forEach(function (dayEl) {
          dayEl.style.display = dayEl.getAttribute('data-day') === day ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
