const filterItems = document.querySelectorAll('.cars-filter li');
const carItems = document.querySelectorAll('.car');
const carsContent = document.getElementById('cars-content');

filterItems.forEach((item) => {
  item.onclick = () => {
    filterItems.forEach((el) => el.classList.remove('active'));
    item.classList.add('active');

    const filterText = item.textContent.toLowerCase();

    carItems.forEach((car) => {
      if (
        filterText === 'все марки' ||
        car.querySelector('h4').textContent.toLowerCase().includes(filterText)
      ) {
        car.style.display = 'flex';
      } else {
        car.style.display = 'none';
      }
    });

    carsContent.scrollIntoView({ behavior: 'instant' });
  };
});

// ===== Элементы =====
const car = document.getElementById('car');
const nameInput = document.getElementById('name');
const phone = document.getElementById('phone');
const phoneClear = document.getElementById('phone-clear');
const phoneHint = document.getElementById('phone-hint');
const button = document.getElementById('order-action');
const message = document.getElementById('form-message');

// ===== Показ/скрытие кнопки очистки =====
function updateClearButton() {
  if (phone.value && phone.value !== '+') {
    phoneClear.style.display = 'flex';
  } else {
    phoneClear.style.display = 'none';
  }
}

phone.addEventListener('input', updateClearButton);

// ===== Очистка поля телефона =====
phoneClear.addEventListener('click', () => {
  phone.value = '';
  phoneHint.textContent = '';
  phone.style.border = '2px solid white';
  phoneClear.style.display = 'none';
  phone.focus();
});

// ===== Страны =====
const countries = [
  {
    code: '7',
    min: 10,
    flag: '🇷🇺',
    name: 'Россия / Казахстан',
    format: (v) =>
      `+7 (${v.slice(1, 4)}) ${v.slice(4, 7)}-${v.slice(7, 9)}-${v.slice(
        9,
        11
      )}`,
  },

  {
    code: '380',
    min: 9,
    flag: '🇺🇦',
    name: 'Украина',
    format: (v) =>
      `+380 (${v.slice(3, 5)}) ${v.slice(5, 8)}-${v.slice(8, 10)}-${v.slice(
        10,
        12
      )}`,
  },

  {
    code: '1',
    min: 10,
    flag: '🇺🇸',
    name: 'США',
    format: (v) => `+1 (${v.slice(1, 4)}) ${v.slice(4, 7)}-${v.slice(7, 11)}`,
  },

  {
    code: '49',
    min: 10,
    flag: '🇩🇪',
    name: 'Германия',
    format: (v) => `+49 ${v.slice(2, 5)} ${v.slice(5, 9)}-${v.slice(9)}`,
  },

  {
    code: '33',
    min: 9,
    flag: '🇫🇷',
    name: 'Франция',
    format: (v) =>
      `+33 ${v.slice(2, 3)} ${v.slice(3, 5)} ${v.slice(5, 7)} ${v.slice(
        7,
        9
      )} ${v.slice(9)}`,
  },

  {
    code: '44',
    min: 10,
    flag: '🇬🇧',
    name: 'Великобритания',
    format: (v) => `+44 ${v.slice(2, 6)} ${v.slice(6)}`,
  },
];

// ===== Определение страны =====
function getCountry(digits) {
  return countries.find((c) => digits.startsWith(c.code)) || null;
}

// ===== Автоподстановка + =====
phone.addEventListener('focus', () => {
  if (!phone.value) {
    phone.value = '+';
  }
});

// ===== Маска и подсказка =====
phone.addEventListener('input', () => {
  let digits = phone.value.replace(/\D/g, '');

  if (!digits) {
    phoneHint.textContent = '';
    updateClearButton();
    return;
  }

  const country = getCountry(digits);

  if (country) {
    phone.value = country.format(digits);
    phoneHint.textContent = `${country.flag} ${country.name}`;
  } else {
    phoneHint.textContent = '🌍 Неизвестная страна';
  }
  
  updateClearButton();
});

// ===== Валидация формы =====
button.addEventListener('click', () => {
  message.style.display = 'none';
  let isValid = true;

  const phoneDigits = phone.value.replace(/\D/g, '');
  const country = getCountry(phoneDigits);

  const fields = [
    { el: car, valid: car.value.trim() !== '' },
    { el: nameInput, valid: nameInput.value.trim() !== '' },
    {
      el: phone,
      valid:
        country &&
        phoneDigits.length >= 10 &&
        phoneDigits.length >= country.min,
    },
  ];

  fields.forEach((field) => {
    field.el.style.border = field.valid ? '2px solid white' : '2px solid red';
    if (!field.valid) isValid = false;
  });

  if (isValid) {
    message.textContent = 'Спасибо за заявку! Мы скоро свяжемся с вами';
    message.style.display = 'block';

    fields.forEach((field) => (field.el.value = ''));
    phoneHint.textContent = '';
    updateClearButton();
  }
});
