export const initInteractiveCalendar = () => {
  const calendarGrid = document.getElementById('calendarGrid');
  const calendarFilters = document.getElementById('calendarFilters');
  if (!calendarGrid) return;

  const events = [
    {
      date: '2026-12-03',
      tag: 'Экскурсия',
      category: 'excursion',
      title: 'Экскурсия по лабораториям ПИШ',
      time: '10:00',
      location: 'Главный корпус',
      desc: 'описание',
    },
    {
      date: '2026-12-05',
      tag: 'Мастер-класс',
      category: 'masterclass',
      title: 'Мастер-класс в лаборатории «Образ»',
      time: '14:00',
      location: 'Лаборатория «Образ»',
      desc: 'описание',
    },
    {
      date: '2026-12-12',
      tag: 'Лекция',
      category: 'lecture',
      title: 'Встреча с преподавателями',
      time: '11:00',
      location: 'Актовый зал',
      desc: 'описание',
    },
    {
      date: '2026-12-24',
      tag: 'Экскурсия',
      category: 'excursion',
      title: 'Лаборатория «Дронлаб»',
      time: '10:00',
      location: 'Лаборатория «Дронлаб»',
      desc: 'описание',
    },
    {
      date: '2026-12-28',
      tag: 'Для родителей',
      category: 'parents',
      title: 'Презентация образовательных программ',
      time: '15:00',
      location: 'Актовый зал',
      desc: 'описание',
    }
  ];

  const monthNames = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  let currentFilter = 'all';

  // Генерация карточек
  const renderCards = () => {
    calendarGrid.innerHTML = '';

    events.forEach(event => {
      const [, month, day] = event.date.split('-').map(Number);
      
      const card = document.createElement('article');
      card.className = `calendar-card calendar-card--${event.category}`;
      card.dataset.category = event.category; // для фильтрации
      
      card.innerHTML = `
        <div class="calendar-card__sidebar calendar-card__sidebar--${event.category}">
          <span class="calendar-card__category">${event.tag}</span>
        </div>

        <div class="calendar-card__content">
          <div class="calendar-card__meta">
            <span class="calendar-card__date-inline">${String(day).padStart(2, '0')}</span> 
            ${monthNames[month - 1]}
            <span class="calendar-card__dot">•</span>
            <span class="calendar-card__time">${event.time}</span>
            <span class="calendar-card__dot">•</span>
          </div>
          <span class="calendar-card__location">${event.location}</span>
          
          <h3 class="calendar-card__title">${event.title}</h3>
          <p class="calendar-card__desc">${event.desc}</p>
          <div class="calendar-card__footer">
            <a href="#signup" class="calendar-card__btn">Записаться</a>
          </div>
        </div>
      `;
      
      calendarGrid.appendChild(card);
    });

    // текущий фильтр
    applyFilter();
  };

  // Применение фильтра
  const applyFilter = () => {
    const cards = calendarGrid.querySelectorAll('.calendar-card');
    
    cards.forEach(card => {
      const category = card.dataset.category;
      
      if (currentFilter === 'all' || category === currentFilter) {
        card.classList.remove('calendar-card--hidden');
        // Перезапускаем анимацию
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
      } else {
        card.classList.add('calendar-card--hidden');
      }
    });
  };

  // Обработчики чипов
  if (calendarFilters) {
    calendarFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('.calendar__chip');
      if (!chip) return;

      // Обновляем активный чип
      calendarFilters.querySelectorAll('.calendar__chip').forEach(c => 
        c.classList.remove('calendar__chip--active')
      );
      chip.classList.add('calendar__chip--active');

      // Обновляем фильтр и применяем
      currentFilter = chip.dataset.filter;
      applyFilter();
    });
  }

  renderCards();
};