const COUNTRIES = {
  AF: 'Афганистан', AX: 'Аландские острова', AL: 'Албания', DZ: 'Алжир', AS: 'Американское Самоа', AD: 'Андорра',
  AO: 'Ангола', AI: 'Ангилья', AQ: 'Антарктида', AG: 'Антигуа и Барбуда', AR: 'Аргентина', AM: 'Армения', AW: 'Аруба',
  AU: 'Австралия', AT: 'Австрия', AZ: 'Азербайджан', BS: 'Багамские Острова', BH: 'Бахрейн', BD: 'Бангладеш',
  BB: 'Барбадос', BY: 'Беларусь', BE: 'Бельгия', BZ: 'Белиз', BJ: 'Бенин', BM: 'Бермудские острова', BT: 'Бутан',
  BO: 'Боливия', BA: 'Босния и Герцеговина', BW: 'Ботсвана', BR: 'Бразилия', IO: 'Британская территория в Индийском океане',
  VG: 'Британские Виргинские острова', BN: 'Бруней', BG: 'Болгария', BF: 'Буркина-Фасо', BI: 'Бурунди', KH: 'Камбоджа',
  CM: 'Камерун', CA: 'Канада', CV: 'Кабо-Верде', BQ: 'Карибские Нидерланды', KY: 'Каймановы острова',
  CF: 'Центральноафриканская Республика', TD: 'Чад', CL: 'Чили', CN: 'Китай', CX: 'Остров Рождества', CC: 'Кокосовые острова',
  CO: 'Колумбия', KM: 'Коморы', CG: 'Конго', CD: 'Демократическая Республика Конго', CK: 'Острова Кука', CR: 'Коста-Рика',
  HR: 'Хорватия', CU: 'Куба', CW: 'Кюрасао', CY: 'Кипр', CZ: 'Чехия', DK: 'Дания', DJ: 'Джибути', DM: 'Доминика',
  DO: 'Доминиканская Республика', EC: 'Эквадор', EG: 'Египет', SV: 'Сальвадор', GQ: 'Экваториальная Гвинея', ER: 'Эритрея',
  EE: 'Эстония', ET: 'Эфиопия', FK: 'Фолклендские острова', FO: 'Фарерские острова', FJ: 'Фиджи', FI: 'Финляндия',
  FR: 'Франция', GF: 'Французская Гвиана', PF: 'Французская Полинезия', TF: 'Французские Южные и Антарктические территории',
  GA: 'Габон', GM: 'Гамбия', GE: 'Грузия', DE: 'Германия', GH: 'Гана', GI: 'Гибралтар', GR: 'Греция', GL: 'Гренландия',
  GD: 'Гренада', GP: 'Гваделупа', GU: 'Гуам', GT: 'Гватемала', GN: 'Гвинея', GW: 'Гвинея-Бисау', GY: 'Гайана', HT: 'Гаити',
  HN: 'Гондурас', HK: 'Гонконг', HU: 'Венгрия', IS: 'Исландия', IN: 'Индия', ID: 'Индонезия', IR: 'Иран', IQ: 'Ирак',
  IE: 'Ирландия', IM: 'Остров Мэн', IL: 'Израиль', IT: 'Италия', CI: 'Кот-д’Ивуар', JM: 'Ямайка', JP: 'Япония', JE: 'Джерси',
  JO: 'Иордания', KZ: 'Казахстан', KE: 'Кения', KI: 'Кирибати', XK: 'Косово', KW: 'Кувейт', KG: 'Киргизия', LA: 'Лаос',
  LV: 'Латвия', LB: 'Ливан', LS: 'Лесото', LR: 'Либерия', LY: 'Ливия', LI: 'Лихтенштейн', LT: 'Литва', LU: 'Люксембург',
  MO: 'Макао', MK: 'Северная Македония', MG: 'Мадагаскар', MW: 'Малави', MY: 'Малайзия', MV: 'Мальдивы', ML: 'Мали',
  MT: 'Мальта', MH: 'Маршалловы Острова', MQ: 'Мартиника', MR: 'Мавритания', MU: 'Маврикий', YT: 'Майотта', MX: 'Мексика',
  MD: 'Молдова', MC: 'Монако', MN: 'Монголия', ME: 'Черногория', MS: 'Монтсеррат', MA: 'Марокко', MZ: 'Мозамбик', MM: 'Мьянма',
  NA: 'Намибия', NR: 'Науру', NP: 'Непал', NL: 'Нидерланды', NC: 'Новая Каледония', NZ: 'Новая Зеландия', NI: 'Никарагуа',
  NE: 'Нигер', NG: 'Нигерия', NU: 'Ниуэ', NF: 'Остров Норфолк', KP: 'Северная Корея', MP: 'Северные Марианские острова',
  NO: 'Норвегия', OM: 'Оман', PK: 'Пакистан', PW: 'Палау', PS: 'Палестина', PA: 'Панама', PG: 'Папуа — Новая Гвинея',
  PY: 'Парагвай', PE: 'Перу', PH: 'Филиппины', PN: 'Острова Питкэрн', PL: 'Польша', PT: 'Португалия', PR: 'Пуэрто-Рико',
  QA: 'Катар', RE: 'Реюньон', RO: 'Румыния', RU: 'Россия', RW: 'Руанда', SH: 'Остров Святой Елены', KN: 'Сент-Китс и Невис',
  LC: 'Сент-Люсия', PM: 'Сен-Пьер и Микелон', VC: 'Сент-Винсент и Гренадины', WS: 'Самоа', SM: 'Сан-Марино',
  ST: 'Сан-Томе и Принсипи', SA: 'Саудовская Аравия', SN: 'Сенегал', RS: 'Сербия', SC: 'Сейшельские острова',
  SL: 'Сьерра-Леоне', SG: 'Сингапур', SX: 'Синт-Мартен', SK: 'Словакия', SI: 'Словения', SB: 'Соломоновы Острова',
  SO: 'Сомали', ZA: 'ЮАР', GS: 'Южная Георгия и Южные Сандвичевы острова', KR: 'Южная Корея', SS: 'Южный Судан',
  ES: 'Испания', LK: 'Шри-Ланка', SD: 'Судан', SR: 'Суринам', SJ: 'Шпицберген и Ян-Майен', SZ: 'Эсватини', SE: 'Швеция',
  CH: 'Швейцария', SY: 'Сирия', TW: 'Тайвань', TJ: 'Таджикистан', TZ: 'Танзания', TH: 'Таиланд', TL: 'Восточный Тимор',
  TG: 'Того', TK: 'Токелау', TO: 'Тонга', TT: 'Тринидад и Тобаго', TN: 'Тунис', TR: 'Турция', TM: 'Туркменистан',
  TC: 'Тёркс и Кайкос', TV: 'Тувалу', UG: 'Уганда', UA: 'Украина', AE: 'ОАЭ', GB: 'Великобритания', US: 'США',
  UM: 'Внешние малые острова США', VI: 'Американские Виргинские острова', UY: 'Уругвай', UZ: 'Узбекистан', VU: 'Вануату',
  VA: 'Ватикан', VE: 'Венесуэла', VN: 'Вьетнам', WF: 'Уоллис и Футуна', EH: 'Западная Сахара', YE: 'Йемен', ZM: 'Замбия',
  ZW: 'Зимбабве'
};

// Константы для цветов карты, соответствующие :root
const MAP_COLORS = {
  visitedFill: '#dcfce7',
  visitedStroke: '#16a34a',
  unvisitedFill: '#f8fafc',
  unvisitedStroke: '#1e293b',
  hoverVisited: '#bbf7d0',
  hoverUnvisited: '#cbd5e1'
};

document.addEventListener('DOMContentLoaded', () => {
  const worldMap = document.getElementById('world-map');
  const mapContainer = document.getElementById('map-container');

  if (!worldMap || !mapContainer) {
    console.error('Карта не найдена!');
    return;
  }

  let scale = 1;
  let currentOffsetX = 0;
  let currentOffsetY = 0;
  let isDragging = false;
  let startX, startY;

  function updateTransform() {
    const containerRect = mapContainer.getBoundingClientRect();
    const contentWidth = containerRect.width * scale;
    const contentHeight = containerRect.height * scale;

    let clampedX = currentOffsetX;
    let clampedY = currentOffsetY;

    if (contentWidth > containerRect.width) {
      const maxX = (contentWidth - containerRect.width) / 2;
      clampedX = Math.min(maxX, Math.max(-maxX, currentOffsetX));
    } else {
      clampedX = 0;
    }

    if (contentHeight > containerRect.height) {
      const maxY = (contentHeight - containerRect.height) / 2;
      clampedY = Math.min(maxY, Math.max(-maxY, currentOffsetY));
    } else {
      clampedY = 0;
    }

    mapContainer.style.transform = `translate(${clampedX}px, ${clampedY}px) scale(${scale})`;
  }

  // Zoom управление
  document.getElementById('zoom-in')?.addEventListener('click', () => {
    scale = Math.min(scale + 0.2, 3);
    updateTransform();
  });

  document.getElementById('zoom-out')?.addEventListener('click', () => {
    scale = Math.max(scale - 0.2, 0.5);
    updateTransform();
  });

  document.getElementById('reset-zoom')?.addEventListener('click', () => {
    scale = 1;
    currentOffsetX = 0;
    currentOffsetY = 0;
    updateTransform();
  });

  // Перетаскивание мышью
  mapContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - currentOffsetX;
    startY = e.clientY - currentOffsetY;
    mapContainer.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    currentOffsetX = e.clientX - startX;
    currentOffsetY = e.clientY - startY;
    updateTransform();
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    mapContainer.style.cursor = 'pointer';
  });

  document.addEventListener('mouseleave', () => {
    if (isDragging) {
      isDragging = false;
      mapContainer.style.cursor = 'pointer';
    }
  });

  // --- ИНТЕРАКТИВНОСТЬ СТРАН ---
  function getCountryData(code) {
    const all = JSON.parse(localStorage.getItem('travelLogData') || '{}');
    return all[code] || { visited: false, review: '', rating: 0, photo: '' };
  }

  function saveCountryData(code, data) {
    const all = JSON.parse(localStorage.getItem('travelLogData') || '{}');
    all[code] = data;
    localStorage.setItem('travelLogData', JSON.stringify(all));
    updateStats();
  }

  function updatePathStyle(path, visited) {
    if (visited) {
      path.style.fill = MAP_COLORS.visitedFill;
      path.style.stroke = MAP_COLORS.visitedStroke;
    } else {
      path.style.fill = MAP_COLORS.unvisitedFill;
      path.style.stroke = MAP_COLORS.unvisitedStroke;
    }
  }

  // Обработка стран
  const paths = worldMap.querySelectorAll('path[id]');
  paths.forEach(path => {
    path.style.cursor = 'pointer';
    const code = path.id;

    // Устанавливаем начальный стиль
    const data = getCountryData(code);
    updatePathStyle(path, data.visited);

    // Наведение
    path.addEventListener('mouseenter', () => {
      const isCurrentlyVisited = getCountryData(code).visited;
      if (isCurrentlyVisited) {
        path.style.fill = MAP_COLORS.hoverVisited;
      } else {
        path.style.fill = MAP_COLORS.hoverUnvisited;
      }
    });

    // Уход
    path.addEventListener('mouseleave', () => {
      const isCurrentlyVisited = getCountryData(code).visited;
      updatePathStyle(path, isCurrentlyVisited);
    });

    // Клик
    path.addEventListener('click', () => {
      openCountryModal(code, COUNTRIES[code] || code);
    });
  });

  // --- СТАТИСТИКА ---
  function updateStats() {
    const allData = JSON.parse(localStorage.getItem('travelLogData') || '{}');
    const visitedCountries = Object.values(allData).filter(item => item.visited);
    const totalVisited = visitedCountries.length;
    const totalCountries = Object.keys(COUNTRIES).length;

    document.getElementById('visited-count').textContent = totalVisited;
    const progressPercent = totalVisited / totalCountries * 100;
    document.getElementById('progress-fill').style.width = `${Math.min(progressPercent, 100)}%`;

    const reviews = visitedCountries.filter(item => item.review.trim());
    const photos = visitedCountries.filter(item => item.photo);
    document.getElementById('review-count').textContent = reviews.length;
    document.getElementById('photo-count').textContent = photos.length;

    const ratings = visitedCountries
      .map(item => item.rating)
      .filter(r => r > 0);
    const avgRating = ratings.length > 0
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
      : '—';
    document.getElementById('avg-rating').textContent = avgRating;

    const topCountries = visitedCountries
      .filter(item => item.rating > 0)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

    const topList = document.getElementById('top-countries');
    if (topCountries.length > 0) {
      topList.innerHTML = topCountries.map(item => {
        const code = Object.keys(allData).find(k => allData[k] === item);
        const name = COUNTRIES[code] || code;
        return `<li>${name} — ${item.rating}★</li>`;
      }).join('');
    } else {
      topList.innerHTML = '<li>Нет оценённых стран</li>';
    }
  }

  updateStats();

  // --- МОДАЛЬНОЕ ОКНО ---
  function openCountryModal(code, name) {
    const data = getCountryData(code);
    let photoToDelete = false;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div style="background: white; padding: 20px; border-radius: 8px; max-width: 500px; width: 100%;">
        <h3 style="margin: 0 0 12px; color: #1e293b;">${name}</h3>
        <label style="display: flex; align-items: center; margin-bottom: 15px;">
          <input type="checkbox" id="visited-check" ${data.visited ? 'checked' : ''}>
          <span style="margin-left: 8px;">Посетил</span>
        </label>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px; font-weight: 500;">Ваша оценка:</label>
          <div id="rating" style="color: #fbbf24; font-size: 24px; cursor: pointer;">★★★★★</div>
          <input type="hidden" id="rating-value" value="${data.rating || 0}">
        </div>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px; font-weight: 500;">Ваш отзыв:</label>
          <textarea id="review-text" style="width: 100%; height: 80px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; resize: vertical;">${data.review || ''}</textarea>
        </div>
        <div style="margin-bottom: 15px;">
          <label style="display: block; margin-bottom: 5px; font-weight: 500;">Фото:</label>
          <input type="file" id="photo-upload" accept="image/*" style="width: 100%; padding: 6px; border: 1px solid #cbd5e1; border-radius: 6px;">
          ${data.photo ? `
            <div id="photo-container" style="margin-top: 10px;">
              <img id="photo-preview" src="${data.photo}" style="max-width: 100%; max-height: 200px; border-radius: 6px; margin-bottom: 8px; object-fit: contain;">
              <button id="delete-photo" style="background: #ef4444; color: white; border: none; padding: 4px 10px; border-radius: 4px; cursor: pointer;">Удалить фото</button>
            </div>
          ` : ''}
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px;">
          <button id="close-btn" style="background: #f1f5f9; color: #1e293b; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer;">Закрыть</button>
          <button id="save-btn" style="background: #3b82f6; color: white; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-weight: 500;">Сохранить</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Закрытие
    modal.querySelector('#close-btn').onclick = () => document.body.removeChild(modal);
    modal.onclick = (e) => { if (e.target === modal) document.body.removeChild(modal); };

    // Оценка
    const ratingEl = modal.querySelector('#rating');
    const ratingInput = modal.querySelector('#rating-value');
    ratingEl.innerHTML = '★★★★★'.split('').map((star, i) =>
      `<span data-value="${i + 1}" style="color: ${(i + 1) <= (data.rating || 0) ? '#fbbf24' : '#e2e8f0'}">★</span>`
    ).join('');
    ratingEl.querySelectorAll('span').forEach(span => {
      span.addEventListener('click', () => {
        const val = parseInt(span.dataset.value);
        ratingInput.value = val;
        ratingEl.querySelectorAll('span').forEach((s, i) => {
          s.style.color = (i + 1) <= val ? '#fbbf24' : '#e2e8f0';
        });
      });
    });

    // Удаление фото
    const deleteBtn = modal.querySelector('#delete-photo');
    if (deleteBtn) {
      deleteBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        photoToDelete = true;
        modal.querySelector('#photo-container').remove();
      };
    }

    // Сохранение
    const saveBtn = modal.querySelector('#save-btn');
    saveBtn.onclick = () => {
      const visited = modal.querySelector('#visited-check').checked;
      const review = (modal.querySelector('#review-text').value || '').trim();
      const rating = parseInt(ratingInput.value) || 0;
      let photo = data.photo;

      if (photoToDelete) photo = '';

      const fileInput = modal.querySelector('#photo-upload');
      if (fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          saveCountryData(code, { visited, review, rating, photo: reader.result });
          const targetPath = document.querySelector(`#world-map path[id="${code}"]`);
          if (targetPath) {
            const isNowVisited = getCountryData(code).visited;
            updatePathStyle(targetPath, isNowVisited);
          }
          document.body.removeChild(modal);
        };
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        saveCountryData(code, { visited, review, rating, photo });
        const targetPath = document.querySelector(`#world-map path[id="${code}"]`);
        if (targetPath) {
          const isNowVisited = getCountryData(code).visited;
          updatePathStyle(targetPath, isNowVisited);
        }
        document.body.removeChild(modal);
      }
    };
  }
});