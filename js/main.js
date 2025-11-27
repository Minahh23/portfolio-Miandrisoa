document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const menu = document.getElementById('menu');
  if (navToggle && menu) {
    navToggle.addEventListener('click', function () {
      menu.classList.toggle('active');
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', (!expanded).toString());
    });
  }

  // Contact form client-side validation + Formspree integration
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', function (e) {
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        e.preventDefault();
        showFeedback('Please complete all fields before sending.', true);
        return;
      }

      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        e.preventDefault();
        showFeedback('Please provide a valid email address.', true);
        return;
      }

      // Allow form to submit to Formspree
      showFeedback('Sending...', false);
    });

    // Listen for form submission success/error via Formspree redirect
    form.addEventListener('formspree-submit', function () {
      showFeedback('Thanks — your message was sent!', false);
      form.reset();
    });
  }

  function showFeedback(msg, isError) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.style.color = isError ? '#ffb4b4' : '#9ff';
  }
});
