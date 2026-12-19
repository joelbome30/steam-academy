import { animateUI } from './motion.js';

export function initializeHomeInteractions() {
  const controller = new AbortController();
  const { signal } = controller;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  // Set the starting position before observing off-screen content. Starting a
  // fade only after it is already visible made it flash on fast scrolls.
  if (!motionPreference.matches && 'IntersectionObserver' in window) {
    const motionTargets = [...document.querySelectorAll(
      '.courses-section .section-heading, .course-explorer, .course-outcomes, ' +
      '.community-section .section-heading, .photo-grid figure, .method-heading, ' +
      '.robot-logic, .method-list details, .faq-heading, .faq-item, .experience-grid > *'
    )];
    const timeouts = new Set();
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        revealObserver.unobserve(entry.target);
        item.classList.add('scroll-motion-revealed');
        const cleanup = () => {
          item.classList.remove('scroll-motion-pending', 'scroll-motion-revealed');
          timeouts.delete(fallback);
        };
        const fallback = setTimeout(cleanup, 500);
        timeouts.add(fallback);
        item.addEventListener('transitionend', event => {
          if (event.propertyName !== 'translate') return;
          clearTimeout(fallback);
          cleanup();
        }, { once: true, signal });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    motionTargets.forEach(item => {
      // Leave content already in the first viewport alone; it has no entrance
      // animation to flash in after the page has rendered.
      if (item.getBoundingClientRect().top <= window.innerHeight) return;
      item.classList.add('scroll-motion-pending');
      revealObserver.observe(item);
    });
    signal.addEventListener('abort', () => {
      revealObserver.disconnect();
      timeouts.forEach(clearTimeout);
      motionTargets.forEach(item => item.classList.remove('scroll-motion-pending', 'scroll-motion-revealed'));
    }, { once: true });
  }

  // The PlayCanvas scene starts automatically; the image remains visible during loading.
  const robotStatus = document.querySelector('.robot-status');
  const robotLoading = document.querySelector('.robot-progress');
  robotLoading.hidden = false;
  robotStatus.textContent = 'Cargando el modelo 3D del robot.';
  import(/* @vite-ignore */ new URL('robot-viewer.js?v=33', document.baseURI).href)
    .then(({ createRobotViewer }) => {
      signal.throwIfAborted();
      return createRobotViewer({ signal });
    })
    .then(() => {
      if (signal.aborted) return;
      robotStatus.textContent = 'Robot de ruedas con sensores y circuitos. Puede explorarlo con los botones de giro o arrastrándolo.';
    })
    .catch(() => {
      if (signal.aborted) return;
      robotLoading.hidden = true;
      document.querySelector('#robot-scene').classList.remove('scene-ready');
      robotStatus.textContent = 'Vista estática de un robot de ruedas con sensores y circuitos. La vista 3D no está disponible.';
    });

  // Contact options; this static page does not collect booking details.
  const openBooking = document.getElementById('open-booking');
  const bookingModal = document.getElementById('booking-modal');
  if (openBooking && bookingModal) {
    let returnFocus;
    let previousOverflow;
    let closing = false;
    const background = [...bookingModal.parentElement.children].filter(element => element !== bookingModal);
    let previousInert;
    const closeButton = bookingModal.querySelector('.modal-close');
    const showModal = () => {
      returnFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;
      previousInert = background.map(element => element.inert);
      background.forEach(element => { element.inert = true; });
      bookingModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeButton.focus();
      animateUI(bookingModal.querySelector('.modal-panel'), [{ opacity: 0, transform: 'translateY(16px) scale(.98)' }, { opacity: 1, transform: 'none' }], 280);
    };
    const hideModal = async () => {
      if (closing || bookingModal.getAttribute('aria-hidden') === 'true') return;
      closing = true;
      const animation = animateUI(bookingModal.querySelector('.modal-panel'), [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(10px) scale(.98)' }
      ], 180);
      if (animation) await animation.finished.catch(() => {});
      bookingModal.setAttribute('aria-hidden', 'true');
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      document.body.style.overflow = previousOverflow;
      returnFocus?.focus();
      closing = false;
    };
    openBooking.addEventListener('click', showModal, { signal });
    bookingModal.addEventListener('click', e => { if (e.target && e.target.dataset && e.target.dataset.close) hideModal(); }, { signal });
    closeButton.addEventListener('click', hideModal, { signal });
    bookingModal.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); hideModal(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...bookingModal.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }, { signal });
  }

  return () => controller.abort();
}
