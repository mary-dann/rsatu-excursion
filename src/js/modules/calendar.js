export const initInteractiveCalendar = () => {
  const calendarGrid = document.getElementById('calendarGrid');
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
      status: 'Мало мест',
      statusClass: 'calendar-card__status--few'
    },
    {
      date: '2026-12-05',
      tag: 'Мастер-класс',
      category: 'masterclass',
      title: 'Мастер-класс в лаборатории «Образ»',
      time: '14:00',
      location: 'Лаборатория «Образ»',
      desc: 'описание',
      status: 'Есть места',
      statusClass: 'calendar-card__status--ok'
    },
    {
      date: '2026-12-12',
      tag: 'Лекция',
      category: 'lecture',
      title: 'Встреча с преподавателями',
      time: '11:00',
      location: 'Актовый зал',
      desc: 'описание',
      status: 'Есть места',
      statusClass: 'calendar-card__status--ok'
    },
    {
      date: '2026-12-24',
      tag: 'Экскурсия',
      category: 'excursion',
      title: 'Лаборатория «Дронлаб»',
      time: '10:00',
      location: 'Лаборатория «Дронлаб»',
      desc: 'описание',
      status: 'Есть места',
      statusClass: 'calendar-card__status--ok'
    },
    {
      date: '2026-12-28',
      tag: 'Для родителей',
      category: 'parents',
      title: 'Презентация образовательных программ',
      time: '15:00',
      location: 'Актовый зал',
      desc: 'Вописание',
      status: 'Есть места',
      statusClass: 'calendar-card__status--ok'
    }
  ];

  const monthNames = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  // генерация карточек
  const renderCards = () => {
    calendarGrid.innerHTML = '';

    events.forEach(event => {
      const [, month, day] = event.date.split('-').map(Number);
      
      const card = document.createElement('article');
      card.className = 'calendar-card';
      card.innerHTML = `
        <div class="calendar-card__date calendar-card__date--${event.category}">
          <span class="calendar-card__day">${String(day).padStart(2, '0')}</span>
          <span class="calendar-card__month">${monthNames[month - 1]}</span>
        </div>
        <div class="calendar-card__content">
          <div class="calendar-card__tag">${event.tag}</div>
          <h3 class="calendar-card__title">${event.title}</h3>
          <div class="calendar-card__meta">
            <span class="calendar-card__time">${event.time}</span>
            <span class="calendar-card__dot">•</span>
            <span class="calendar-card__location">${event.location}</span>
          </div>
          <p class="calendar-card__desc">${event.desc}</p>
          <div class="calendar-card__footer">
            <span class="calendar-card__status ${event.statusClass}">${event.status}</span>
            <a href="#signup" class="calendar-card__btn">Записаться</a>
          </div>
        </div>
      `;
      
      calendarGrid.appendChild(card);
    });

    console.log('Карточки сгенерированы:', events.length);
  };

  renderCards();
};