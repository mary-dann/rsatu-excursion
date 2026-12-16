export const initPartnersCarousel = () => {  
  const carousel = document.getElementById('partnersCarousel');
  if (!carousel) return;

  const btnPrev = carousel.parentElement.querySelector('.partners__btn--prev');
  const btnNext = carousel.parentElement.querySelector('.partners__btn--next');

  const getScrollStep = () => {
    const partner = carousel.querySelector('.partner');
    if (!partner) return 232;
    return partner.offsetWidth + 32;
  };

  btnPrev?.addEventListener('click', () => {
    carousel.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
  });

  btnNext?.addEventListener('click', () => {
    carousel.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
  });

  const updateButtons = () => {
    const isAtStart = carousel.scrollLeft <= 10;
    const isAtEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10;
    
    btnPrev?.classList.toggle('is-hidden', isAtStart);
    btnNext?.classList.toggle('is-hidden', isAtEnd);
  };

  carousel.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  setTimeout(updateButtons, 100);
};