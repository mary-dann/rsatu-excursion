import '../styles/main.css';

// import flatpickr from 'flatpickr';
// import { Russian } from 'flatpickr/dist/l10n/ru.js';
import 'flatpickr/dist/flatpickr.css';
import { initInteractiveCalendar } from './modules/calendar.js';

import { initLightbox } from './modules/lightbox.js';
import { initFaqAccordion } from './modules/faq.js';
import { initRevealAnimations } from './modules/reveal.js';
import { initLabCardFlip } from './modules/labs.js';
import { initPartnersCarousel } from './modules/partners.js';
import { initAboutAnimations } from './modules/about.js';

import { jarallax } from 'jarallax';
import 'jarallax/dist/jarallax.min.css';

const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      || window.innerWidth < 768;
};

const initScrollProgress = () => {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;

  const runner = document.createElement('div');
  runner.className = 'scroll-progress__runner';
  runner.style.background = '#0d9488'; 
  progressBar.appendChild(runner);

  const plane = document.createElement('div');
  plane.className = 'scroll-progress__plane';
  progressBar.appendChild(plane);

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;

    runner.style.transform = `scaleX(${progress})`;
    plane.style.left = `${progress * 100}%`;
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateProgress();
};

const initHeroVideo = () => {
  const video = document.querySelector('.hero__video');
  if (!video) return;

  // Замедление видео
  video.playbackRate = 0.7;

  // На мобильных — отключаем видео, показываем фото
  if (isMobile()) {
    video.pause();
    video.removeAttribute('autoplay');
    video.style.display = 'none';
    
    const img = video.querySelector('img');
    if (img) img.style.display = 'block';
  }
};

jarallax(document.querySelectorAll('.jarallax'), { speed: 0.3 });

const initDividerParallax = () => {
  const dividers = document.querySelectorAll('.divider.jarallax');
  
  dividers.forEach((divider) => {
    if (isMobile()) {
      const img = divider.querySelector('.jarallax-img');
      if (img) img.style.transform = 'scale(1)';
      return;
    }

    jarallax(divider, {
      type: 'scale',
      speed: 0.3,
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const headerEl = document.querySelector('.header');
  const footerEl = document.querySelector('.footer');
  const root = document.documentElement;

  const setChromeHeights = () => {
    if (headerEl) root.style.setProperty('--header-height', `${headerEl.offsetHeight}px`);
    if (footerEl) root.style.setProperty('--footer-height', `${footerEl.offsetHeight}px`);
  };

  setChromeHeights();
  window.addEventListener('resize', setChromeHeights);
  if (document.fonts?.ready) {
    document.fonts.ready.then(setChromeHeights);
  }

  if (burger && nav) {
    const toggleMenu = (open) => {
      const isOpen = open ?? !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
      document.body.classList.toggle('overflow-hidden', isOpen);

      setTimeout(setChromeHeights, 50);
    };

    burger.addEventListener('click', () => toggleMenu());
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggleMenu(false);
        burger.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(e.target) &&
        !burger.contains(e.target)
      ) {
        toggleMenu(false);
      }
    });
  }

  window.addEventListener('scroll', () => {
    headerEl?.classList.toggle('is-scrolled', window.scrollY > 10);
  }, { passive: true });

  const categoryBtns = document.querySelectorAll('.header__nav-categories');
  const categoryContents = document.querySelectorAll('.header__category-content');

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      categoryBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      categoryContents.forEach(content => content.classList.remove('is-active'));
      const target = document.getElementById(`category-${category}`);
      if (target) target.classList.add('is-active');
    });
  });

  const slider = document.getElementById('hero-slider');
  if (slider) {
    const slides = slider.querySelectorAll('.hero__slide');
    const btnPrev = document.getElementById('hero-prev');
    const btnNext = document.getElementById('hero-next');
    let currentSlide = 0;
    let slideInterval;
    let isAnimating = false;

    const goToSlide = (index) => {
      if (isAnimating) return;
      isAnimating = true;
      slides.forEach((s) => s.classList.remove('is-active'));
      slides[index].classList.add('is-active');
      currentSlide = index;
      setTimeout(() => { isAnimating = false; }, 700);
    };

    const nextSlide = () => goToSlide((currentSlide + 1) % slides.length);
    const prevSlide = () => goToSlide((currentSlide - 1 + slides.length) % slides.length);

    const startAutoPlay = () => {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 3500);
    };
    const stopAutoPlay = () => clearInterval(slideInterval);

    btnNext?.addEventListener('click', (e) => { e.stopPropagation(); nextSlide(); });
    btnPrev?.addEventListener('click', (e) => { e.stopPropagation(); prevSlide(); });

    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    let startX = 0;
    let isDragging = false;

    const handleDragStart = (e) => {
      startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
      isDragging = true;
      stopAutoPlay();
    };

    const handleDragEnd = (e) => {
      if (!isDragging) return;
      isDragging = false;
      const endX = e.type.includes('mouse') ? e.clientX : e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
      startAutoPlay();
    };

    slider.addEventListener('mousedown', handleDragStart);
    slider.addEventListener('mouseup', handleDragEnd);
    slider.addEventListener('mouseleave', () => { isDragging = false; });
    slider.addEventListener('touchstart', handleDragStart, { passive: true });
    slider.addEventListener('touchend', handleDragEnd);

    startAutoPlay();
  }

  const filmTrack = document.getElementById('filmTrack');
  const filmPrev = document.getElementById('filmPrev');
  const filmNext = document.getElementById('filmNext');

  if (filmTrack && filmPrev && filmNext) {
    const getScrollAmount = () => {
      const frame = filmTrack.querySelector('.filmstrip__frame');
      if (!frame) return 400;
      const style = window.getComputedStyle(frame);
      return frame.offsetWidth + parseInt(style.marginRight || 0) + 24;
    };

    filmNext.addEventListener('click', () => {
      filmTrack.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
    filmPrev.addEventListener('click', () => {
      filmTrack.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    const updateButtons = () => {
      const { scrollLeft, scrollWidth, clientWidth } = filmTrack;
      filmPrev.disabled = scrollLeft <= 10;
      filmNext.disabled = scrollLeft + clientWidth >= scrollWidth - 10;
    };

    filmTrack.addEventListener('scroll', updateButtons, { passive: true });
    updateButtons();
    window.addEventListener('resize', updateButtons);
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // const hero = document.querySelector('.hero.jarallax');
  // if (hero) {
  //   jarallax(hero, {
  //     type: 'scale',
  //     speed: 0.1,
  //   });
  // }

  initLightbox();
  initFaqAccordion();
  initRevealAnimations();
  initInteractiveCalendar();
  initLabCardFlip();
  initPartnersCarousel();
  initAboutAnimations();
  initDividerParallax();

  initScrollProgress();
  initHeroVideo();
});