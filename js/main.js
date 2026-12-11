// ===== Бургер-меню (ПР 7) =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

function openMenu() {
  nav.classList.add('nav--open');
  burger.classList.add('burger--active');
  burger.setAttribute('aria-expanded', 'true');
  burger.setAttribute('aria-label', 'Закрыть меню');
  document.body.classList.add('no-scroll');
}

function closeMenu() {
  nav.classList.remove('nav--open');
  burger.classList.remove('burger--active');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Открыть меню');
  document.body.classList.remove('no-scroll');
}

if (burger && nav) {
  // Нажатие на бургер: открыть или закрыть
  burger.addEventListener('click', () => {
    if (nav.classList.contains('nav--open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Нажали на ссылку в меню: меню закрывается
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Если повернули планшет и экран стал шире 768 px — закрываем меню
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });

  // Закрытие меню свайпом вправо
  let startX = 0;
  nav.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  nav.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    if (endX - startX > 80) closeMenu();
  });
}

// Клавиша Esc закрывает меню
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav) closeMenu();
});

// ===== Кнопка «Наверх» (ПР 7) =====
const toTop = document.querySelector('.to-top');

if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.hidden = window.scrollY <= 500;
  }, { passive: true });

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== Слайдер отзывов (ПР 13) =====
// Слайдер есть только на главной, поэтому сначала проверяем, что он найден
const track = document.querySelector('.reviews__track');

if (track) {
  const reviews = track.querySelectorAll('.review');
  const stepSize = () => reviews[0].offsetWidth + 16; // ширина карточки + промежуток

  document.querySelectorAll('.slider-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      track.scrollBy({ left: stepSize() * Number(btn.dataset.dir) });
    });
  });

  // Точки-индикаторы
  const dotsBox = document.querySelector('.reviews__dots');
  if (dotsBox) {
    reviews.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' dot--active' : '');
      dot.setAttribute('aria-label', 'Отзыв ' + (i + 1));
      dot.addEventListener('click', () => {
        track.scrollTo({ left: stepSize() * i });
      });
      dotsBox.appendChild(dot);
    });

    track.addEventListener('scroll', () => {
      const index = Math.round(track.scrollLeft / stepSize());
      dotsBox.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('dot--active', i === index);
      });
    }, { passive: true });
  }
}

// ===== Модальные окна (ПР 13) =====
document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
  const dialog = document.getElementById(btn.dataset.openDialog);
  if (!dialog) return;

  btn.addEventListener('click', () => dialog.showModal());

  // Нажали на затемнённый фон вокруг окна — окно закрывается
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// ===== Форма бронирования (ПР 14) =====
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  // Нельзя выбрать дату раньше сегодняшней
  const dateInput = bookingForm.querySelector('#date');
  const today = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  dateInput.min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());

  // Счётчик символов в пожеланиях
  const comment = bookingForm.querySelector('#comment');
  const counter = bookingForm.querySelector('.form__counter');
  if (comment && counter) {
    comment.addEventListener('input', () => {
      counter.textContent = comment.value.length + ' / ' + comment.maxLength;
    });
  }

  // Подстановка +7 в пустое поле телефона
  const phone = bookingForm.querySelector('#phone');
  if (phone) {
    phone.addEventListener('focus', () => {
      if (phone.value === '') phone.value = '+7 ';
    });
  }

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();               // не перезагружаем страницу
    bookingForm.classList.add('form--checked');

    if (!bookingForm.checkValidity()) {
      // Ставим курсор в первое поле с ошибкой
      bookingForm.querySelector(':invalid').focus();
      return;
    }

    bookingForm.querySelector('.form__success').hidden = false;
    bookingForm.reset();
    if (counter) counter.textContent = '0 / ' + comment.maxLength;
    bookingForm.classList.remove('form--checked');
  });
}

// ===== Подписка на рассылку (ПР 14, самостоятельное задание) =====
const subscribeForm = document.getElementById('subscribe-form');

if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = subscribeForm.querySelector('input');
    const note = subscribeForm.querySelector('.form__success');
    if (!email.checkValidity() || email.value === '') {
      email.focus();
      return;
    }
    note.hidden = false;
    subscribeForm.reset();
  });
}

// ===== Лёгкое видео для телефонов (ПР 16) =====
const video = document.querySelector('.video');

if (video && window.matchMedia('(max-width: 767px)').matches) {
  const source = video.querySelector('source');
  if (source && source.dataset.mobile) {
    source.src = source.dataset.mobile;
    video.load();
  }
}
