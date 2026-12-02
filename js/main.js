/* =========================================
   Sticky Nav
   ========================================= */
(function () {
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;

  const SCROLL_THRESHOLD = 24;

  function updateNavBackground() {
    nav.classList.toggle('nav--scrolled', window.scrollY > SCROLL_THRESHOLD);
  }

  updateNavBackground();
  window.addEventListener('scroll', updateNavBackground, { passive: true });
})();

/* =========================================
   Mobile Nav Toggle
   ========================================= */
(function () {
  document.documentElement.classList.add('js');

  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
})();

/* =========================================
   Hero Typewriter
   ========================================= */
(function () {
  const title = document.querySelector('[data-typewriter-title]');
  const target = document.querySelector('[data-typewriter]');
  if (!title || !target) return;

  const words = (target.getAttribute('data-typewriter-words') || '')
    .split('|')
    .map(function (word) { return word.trim(); })
    .filter(Boolean);
  if (words.length < 2) return;

  // Respect reduced-motion: leave the static headline from the HTML untouched.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const TYPE_DELAY = 70;
  const DELETE_DELAY = 35;
  const HOLD_DELAY = 2000;
  const NEXT_WORD_DELAY = 350;

  // Screen readers get one stable headline instead of a stream of partial words.
  title.setAttribute('aria-label', title.textContent.trim());
  target.setAttribute('aria-hidden', 'true');
  target.classList.add('hero__typewriter--active');

  // Reserve the height of the tallest phrase so content below never shifts.
  function reserveHeight() {
    const current = target.textContent;
    title.style.removeProperty('--typewriter-min-height');
    let maxHeight = 0;
    words.forEach(function (word) {
      target.textContent = word;
      maxHeight = Math.max(maxHeight, title.offsetHeight);
    });
    target.textContent = current;
    title.style.setProperty('--typewriter-min-height', maxHeight + 'px');
  }

  reserveHeight();

  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(reserveHeight, 150);
  });

  let wordIndex = 0;
  let charCount = words[0].length;
  let isDeleting = true;

  function tick() {
    const word = words[wordIndex];

    if (isDeleting) {
      charCount -= 1;
      target.textContent = word.slice(0, charCount);
      if (charCount === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, NEXT_WORD_DELAY);
        return;
      }
      setTimeout(tick, DELETE_DELAY);
      return;
    }

    charCount += 1;
    target.textContent = word.slice(0, charCount);
    if (charCount === word.length) {
      isDeleting = true;
      setTimeout(tick, HOLD_DELAY);
      return;
    }
    setTimeout(tick, TYPE_DELAY);
  }

  // The first word is already rendered by the HTML — hold it, then start cycling.
  setTimeout(tick, HOLD_DELAY);
})();

/* =========================================
   Smooth Scroll
   ========================================= */
(function () {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const menu = document.querySelector('[data-nav-menu]');
  const toggle = document.querySelector('[data-nav-toggle]');

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (menu && menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
})();

/* =========================================
   Scroll Reveal
   ========================================= */
(function () {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Only now is it safe to hide content: JS is running and can reveal it again.
  document.documentElement.classList.add('has-reveal');

  const STAGGER_MS = 100;

  // Stagger siblings that share a parent (e.g. the 4 feature cards) so a row
  // cascades in rather than appearing as one block.
  const siblingCounts = new Map();
  items.forEach(function (item) {
    const parent = item.parentElement;
    const index = siblingCounts.get(parent) || 0;
    siblingCounts.set(parent, index + 1);
    item.style.setProperty('--reveal-delay', index * STAGGER_MS + 'ms');
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('reveal--visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  items.forEach(function (item) { observer.observe(item); });
})();

/* =========================================
   Pricing Billing Toggle
   ========================================= */
(function () {
  const toggle = document.querySelector('[data-billing-toggle]');
  if (!toggle) return;

  const options = toggle.querySelectorAll('[data-billing]');
  const prices = document.querySelectorAll('[data-price]');
  const notes = document.querySelectorAll('[data-price-note]');

  function setBilling(period) {
    options.forEach(function (option) {
      const isActive = option.getAttribute('data-billing') === period;
      option.setAttribute('aria-pressed', String(isActive));
      option.classList.toggle('pricing__billing-option--active', isActive);
    });

    prices.forEach(function (price) {
      const value = price.getAttribute('data-price-' + period);
      if (value) price.textContent = value;
    });

    notes.forEach(function (note) {
      const value = note.getAttribute('data-note-' + period);
      if (value) note.textContent = value;
    });
  }

  options.forEach(function (option) {
    option.addEventListener('click', function () {
      setBilling(option.getAttribute('data-billing'));
    });
  });
})();

/* =========================================
   Trial Signup Modal
   ========================================= */
(function () {
  const modal = document.querySelector('[data-trial-modal]');
  const triggers = document.querySelectorAll('[data-trial-open]');
  if (!modal || !triggers.length || typeof modal.showModal !== 'function') return;

  const form = modal.querySelector('[data-trial-form]');
  const formView = modal.querySelector('[data-trial-form-view]');
  const successView = modal.querySelector('[data-trial-success-view]');
  const successTitle = modal.querySelector('[data-trial-success-title]');
  const successMessage = modal.querySelector('[data-trial-success-message]');
  const planLabel = modal.querySelector('[data-trial-plan-label]');
  const closeButtons = modal.querySelectorAll('[data-trial-close]');
  const menu = document.querySelector('[data-nav-menu]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  if (!form || !formView || !successView) return;

  const defaultPlanText = planLabel ? planLabel.textContent : '';
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, message) {
    const error = modal.querySelector('[data-trial-error="' + input.name + '"]');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (!error) return;
    if (message) error.textContent = message;
    error.hidden = !message;
  }

  function validate() {
    const name = form.elements.name;
    const email = form.elements.email;
    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    let firstInvalid = null;

    if (!nameValue) {
      setFieldError(name, 'Please enter your name.');
      firstInvalid = name;
    } else {
      setFieldError(name, '');
    }

    if (!emailValue) {
      setFieldError(email, 'Please enter your email address.');
      firstInvalid = firstInvalid || email;
    } else if (!EMAIL_PATTERN.test(emailValue)) {
      setFieldError(email, 'Please enter a valid email address, like name@company.com.');
      firstInvalid = firstInvalid || email;
    } else {
      setFieldError(email, '');
    }

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function resetModal() {
    form.reset();
    Array.prototype.forEach.call(form.elements, function (field) {
      if (field.name) setFieldError(field, '');
    });
    formView.hidden = false;
    successView.hidden = true;
  }

  function openModal(plan) {
    resetModal();
    if (planLabel) {
      planLabel.textContent = plan
        ? 'You\'re starting a free trial of the ' + plan + ' plan. No credit card required.'
        : defaultPlanText;
    }

    // Close the mobile nav dropdown if the trigger lived inside it.
    if (menu && menu.classList.contains('is-open')) {
      menu.classList.remove('is-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }

    modal.showModal();
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openModal(trigger.getAttribute('data-trial-plan'));
    });
  });

  closeButtons.forEach(function (button) {
    button.addEventListener('click', function () { modal.close(); });
  });

  // A click whose target is the <dialog> itself landed on the backdrop,
  // since .modal__panel fills the entire dialog box.
  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.close();
  });

  // Clear an error as soon as the user starts fixing that field.
  form.addEventListener('input', function (event) {
    if (event.target.getAttribute('aria-invalid') === 'true') {
      setFieldError(event.target, '');
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validate()) return;

    // No signup backend exists yet — this is where the request would be sent.
    const firstName = form.elements.name.value.trim().split(/\s+/)[0];
    const email = form.elements.email.value.trim();

    if (successTitle) successTitle.textContent = 'You\'re in, ' + firstName + '!';
    if (successMessage) {
      successMessage.textContent = 'We sent a link to ' + email + ' to set up your workspace.';
    }

    formView.hidden = true;
    successView.hidden = false;
    if (successTitle) successTitle.focus();
  });
})();
