(() => {
  const sections = document.querySelectorAll('[data-press-guide-section]');

  if (!sections.length) return;

  const getHeaderOffset = () => {
    const headerGroup = document.querySelector('#header-group');
    const headerHeight = headerGroup instanceof HTMLElement ? headerGroup.offsetHeight : 80;
    return headerHeight + 26;
  };

  sections.forEach((section) => {
    if (section.dataset.pressGuideReady === 'true') return;
    section.dataset.pressGuideReady = 'true';

    const links = Array.from(section.querySelectorAll('[data-press-guide-nav]'));
    const targets = links
      .map((link) => {
        const id = link.getAttribute('href');
        return id ? section.querySelector(id) : null;
      })
      .filter(Boolean);

    const setActive = (target) => {
      links.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${target.id}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        const id = link.getAttribute('href');
        const target = id ? section.querySelector(id) : null;

        if (!target) return;

        event.preventDefault();

        const y = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
        window.scrollTo({ top: y, behavior: 'smooth' });
        setActive(target);

        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', id);
        }
      });
    });

    const updateFromScroll = () => {
      const offset = getHeaderOffset() + 20;
      let current = targets[0];

      targets.forEach((target) => {
        if (target.getBoundingClientRect().top - offset <= 0) {
          current = target;
        }
      });

      if (current) setActive(current);
    };

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);
    updateFromScroll();
  });
})();
