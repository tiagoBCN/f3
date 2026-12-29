(() => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeDrawerBtns = document.querySelectorAll('[data-close-drawer]');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  // Header scroll state
  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu drawer
  const setMenuOpen = (open) => {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => setMenuOpen(true));
  closeDrawerBtns.forEach((btn) => btn.addEventListener('click', () => setMenuOpen(false)));
  mobileLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closeLightbox();
    }
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Portfolio Lightbox (Instagram Stories style)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const storyProgress = document.getElementById('story-progress');
  const storyPrev = document.getElementById('story-prev');
  const storyNext = document.getElementById('story-next');

  const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
  let currentIndex = 0;

  if (storyProgress && portfolioItems.length) {
    storyProgress.innerHTML = portfolioItems
      .map(() => '<span class="story-bar"></span>')
      .join('');
  }
  const progressBars = storyProgress ? Array.from(storyProgress.querySelectorAll('.story-bar')) : [];

  const renderStory = (index) => {
    const item = portfolioItems[index];
    if (!item || !lightboxImg || !lightboxCaption) return;
    const img = item.querySelector('img');
    const tag = item.querySelector('.portfolio-caption span')?.textContent || 'Portfólio';
    const title = item.querySelector('.portfolio-caption strong')?.textContent || '';
    if (!img) return;
    currentIndex = index;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    if (lightboxTag) lightboxTag.textContent = tag;
    lightboxCaption.textContent = title;
    progressBars.forEach((bar, i) => {
      bar.classList.toggle('is-done', i < index);
      bar.classList.toggle('is-active', i === index);
    });
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const stepStory = (delta) => {
    if (!portfolioItems.length) return;
    const next = (currentIndex + delta + portfolioItems.length) % portfolioItems.length;
    renderStory(next);
  };

  portfolioItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      renderStory(index);
      lightbox?.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  storyPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepStory(-1);
  });
  storyNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepStory(1);
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
})();
