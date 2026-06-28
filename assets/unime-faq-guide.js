(() => {
  const sections = document.querySelectorAll('[data-unime-faq-section]');

  if (!sections.length) return;

  const getHeaderOffset = () => {
    const headerGroup = document.querySelector('#header-group');
    const headerHeight = headerGroup instanceof HTMLElement ? headerGroup.offsetHeight : 80;

    return headerHeight + 24;
  };

  sections.forEach((section) => {
    if (section.dataset.unimeFaqReady === 'true') return;
    section.dataset.unimeFaqReady = 'true';

    const navLinks = Array.from(section.querySelectorAll('[data-unime-faq-nav]'));
    const topics = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        return id ? section.querySelector(id) : null;
      })
      .filter(Boolean);

    const setActiveNav = (target) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${target.id}`;
        link.classList.toggle('is-active', isActive);

        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const toggleItem = (item, forceOpen = null) => {
      const button = item.querySelector('[data-unime-faq-question]');
      const panel = item.querySelector('[data-unime-faq-panel]');
      const icon = button ? button.querySelector('i') : null;

      if (!(button instanceof HTMLButtonElement) || !(panel instanceof HTMLElement)) return;

      const shouldOpen = forceOpen === null ? button.getAttribute('aria-expanded') !== 'true' : forceOpen;
      const topic = item.closest('[data-unime-faq-topic]');

      if (shouldOpen && topic) {
        topic.querySelectorAll('[data-unime-faq-item]').forEach((sibling) => {
          if (sibling !== item) toggleItem(sibling, false);
        });
      }

      item.classList.toggle('is-open', shouldOpen);
      button.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      panel.hidden = !shouldOpen;

      if (icon) {
        icon.textContent = shouldOpen ? '−' : '+';
      }
    };

    section.querySelectorAll('[data-unime-faq-question]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('[data-unime-faq-item]');
        if (item) toggleItem(item);
      });
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const id = link.getAttribute('href');
        const target = id ? section.querySelector(id) : null;

        if (!target) return;

        event.preventDefault();

        const y = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
        window.scrollTo({ top: y, behavior: 'smooth' });
        setActiveNav(target);

        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', id);
        }
      });
    });

    const updateFromScroll = () => {
      if (!topics.length) return;

      const offset = getHeaderOffset() + 26;
      let current = topics[0];

      topics.forEach((topic) => {
        if (topic.getBoundingClientRect().top - offset <= 0) {
          current = topic;
        }
      });

      setActiveNav(current);
    };

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);
    updateFromScroll();
  });
})();
