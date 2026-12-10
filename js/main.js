/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    if (headerToggleBtn) {
      headerToggleBtn.classList.toggle('bi-list');
      headerToggleBtn.classList.toggle('bi-x');
    }
  }
  if (headerToggleBtn) {
    headerToggleBtn.addEventListener('click', headerToggle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  let scrollTicking = false;
  function requestScrollUpdate(callback) {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        callback();
        scrollTicking = false;
      });
    }
  }

  function handleScrollUpdate() {
    requestScrollUpdate(toggleScrollTop);
    requestScrollUpdate(navmenuScrollspy);
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', handleScrollUpdate, { passive: true });

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
      startDelay: 2000 // add an extra 0.5s before typing begins
    });
  }

  /**
   * Interactive hero skill nodes
   */
  document.querySelectorAll('.orbit-node').forEach((node) => {
    node.addEventListener('click', () => {
      const wasActive = node.classList.contains('active');
      document.querySelectorAll('.orbit-node').forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        node.classList.add('active');
        node.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', () => requestScrollUpdate(navmenuScrollspy));

  /**
   * Smooth scroll progress rail and section reveal
   */
  const scrollRail = document.querySelector('.scroll-rail');
  const scrollRailProgress = document.querySelector('.scroll-rail-progress');
  const scrollRailItems = document.querySelectorAll('.scroll-rail-item');
  const trackedSections = ['hero', 'about', 'skills', 'resume', 'portfolio', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function updateScrollRail() {
    if (!scrollRail || !scrollRailProgress) return;

    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pageHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / pageHeight) * 100)) : 0;
    scrollRailProgress.style.height = progress + '%';

    let activeId = trackedSections[0]?.id;
    const markerPosition = scrollTop + window.innerHeight * 0.42;

    trackedSections.forEach(section => {
      if (section.offsetTop <= markerPosition) {
        activeId = section.id;
      }
    });

    if (pageHeight > 0 && scrollTop >= pageHeight - 4) {
      activeId = 'contact';
    }

    scrollRailItems.forEach(item => {
      item.classList.toggle('active', item.dataset.section === activeId);
    });

    const activeItem = Array.from(scrollRailItems).find(item => item.dataset.section === activeId);
    if (activeItem) {
      const activeColor = getComputedStyle(activeItem).getPropertyValue('--rail-color').trim();
      scrollRail.style.setProperty('--active-rail-color', activeColor);
      scrollRail.style.setProperty('--active-rail-glow', activeColor);
    }
  }

  if (trackedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    trackedSections.forEach(section => sectionObserver.observe(section));

    window.addEventListener('scroll', updateScrollRail, { passive: true });
    window.addEventListener('resize', updateScrollRail);
    window.addEventListener('load', updateScrollRail);
    updateScrollRail();
    setTimeout(updateScrollRail, 250);
  }

})();