// переворот карточек лабораторий
export const initLabCardFlip = () => {
  const labCards = document.querySelectorAll('[data-flip]');
  
  labCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Если клик по ссылке — не переворачиваем
      if (e.target.closest('a')) return;
            
      card.classList.toggle('is-flipped');
    });
  });

  // Закрыть все карточки при клике в пустое место
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-flip]')) {
      labCards.forEach(card => {
        card.classList.remove('is-flipped');
      });
    }
  });
};