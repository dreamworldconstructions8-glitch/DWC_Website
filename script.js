(() => {
  document.documentElement.classList.add('js');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-links');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  const revealItems = document.querySelectorAll('.intro-grid,.section-heading,.service-card,.project-card,.value-card,.service-row,.contact-panel,.form-panel,.split-cta .container');
  if ('IntersectionObserver' in window) {
    revealItems.forEach(item => item.classList.add('reveal'));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  const form = document.querySelector('#enquiry-form');
  if (form) {
    const status = document.querySelector('#form-status');
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!status || !submitButton) return;

      status.hidden = false;
      status.textContent = 'Sending your enquiry…';
      submitButton.disabled = true;

      try {
        const formData = Object.fromEntries(new FormData(form).entries());
        const response = await fetch('https://formsubmit.co/ajax/dreamworldconstructions8@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        const result = await response.json();
        if (!response.ok || result.success === false || result.success === 'false') {
          throw new Error(result.message || 'The form service did not accept the enquiry.');
        }
        form.reset();
        status.textContent = 'Thanks for your enquiry. We’ll get back to you soon.';
      } catch (error) {
        status.textContent = 'Sorry, we could not send your enquiry. Please call +91 90086 32769 or email dreamworldconstructions8@gmail.com.';
      } finally {
        submitButton.disabled = false;
      }
    });
  }
})();