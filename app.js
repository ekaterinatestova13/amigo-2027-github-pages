const root = document.documentElement;
const hero = document.querySelector('.hero');
const looks = [...document.querySelectorAll('[data-look]')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function selectLook(look, updateUrl = false) {
  looks.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.look === look)));
  if (root.dataset.theme !== look) {
    root.dataset.theme = look;
    hero.classList.remove('switching');
    void hero.offsetWidth;
    hero.classList.add('switching');
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('look', look);
    try {
      history.replaceState(null, '', url);
    } catch (error) {
      // Some browsers restrict changing query parameters on local files.
      if (location.protocol !== 'file:') throw error;
    }
  }
}

selectLook(root.dataset.theme);
looks.forEach(button => button.addEventListener('click', () => selectLook(button.dataset.look, true)));

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const reveals = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      reveals.unobserve(target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(element => {
    element.classList.add('ready');
    reveals.observe(element);
  });

  let waiting = false;
  window.addEventListener('scroll', () => {
    if (waiting || reduceMotion.matches) return;
    waiting = true;
    requestAnimationFrame(() => {
      hero.style.setProperty('--drift', Math.min(20, window.scrollY * 0.038) + 'px');
      waiting = false;
    });
  }, { passive: true });
}

const demo = document.querySelector('.light-demo');
const windowFrame = demo.querySelector('.demo-window');
const status = demo.querySelector('.demo-status');
const pleatInputs = [...document.querySelectorAll('.light-controls input')];
const presets = [...document.querySelectorAll('.light-presets button')];
const opening = { top: 21, bottom: 22 };
const maxOpening = 90; // A folded stack remains visible between the two rails.
let drag = null;

function renderPleat() {
  pleatInputs.forEach(input => {
    const edge = input.id.endsWith('top') ? 'top' : 'bottom';
    input.value = opening[edge];
    input.setAttribute('aria-valuetext', opening[edge] + '% открыто');
    input.labels[0].querySelector('output').value = opening[edge] + '%';
    demo.style.setProperty('--open-' + edge, String(opening[edge] / 100));
  });
  presets.forEach(button => {
    const active = Number(button.dataset.top) === opening.top && Number(button.dataset.bottom) === opening.bottom;
    button.setAttribute('aria-pressed', String(active));
  });
  if (opening.top && opening.bottom) status.textContent = 'Открыто с двух сторон';
  else if (opening.top) status.textContent = 'Открыто сверху';
  else if (opening.bottom) status.textContent = 'Открыто снизу';
  else status.textContent = 'Окно закрыто плиссе';
}

function moveEdge(edge, value) {
  const opposite = edge === 'top' ? 'bottom' : 'top';
  opening[edge] = Math.round(Math.max(0, Math.min(value, maxOpening - opening[opposite])));
  renderPleat();
}

pleatInputs.forEach(input => {
  const edge = input.id.endsWith('top') ? 'top' : 'bottom';
  input.addEventListener('input', () => moveEdge(edge, Number(input.value)));
});
presets.forEach(button => button.addEventListener('click', () => {
  opening.top = Number(button.dataset.top);
  opening.bottom = Number(button.dataset.bottom);
  renderPleat();
}));

function followPointer(event) {
  const relativeY = (event.clientY - drag.top - drag.offset) / drag.height;
  moveEdge(drag.edge, (drag.edge === 'top' ? relativeY : 1 - relativeY) * 100);
}

windowFrame.addEventListener('pointerdown', event => {
  const rail = event.target.closest('[data-edge]');
  if (!rail || !event.isPrimary || event.button !== 0 || drag) return;
  const frame = windowFrame.getBoundingClientRect();
  const handle = rail.getBoundingClientRect();
  drag = {
    id: event.pointerId,
    edge: rail.dataset.edge,
    top: frame.top,
    height: frame.height,
    offset: event.clientY - handle.top - handle.height / 2
  };
  windowFrame.setPointerCapture(event.pointerId);
  demo.classList.add('is-dragging');
});
windowFrame.addEventListener('pointermove', event => {
  if (drag?.id === event.pointerId) followPointer(event);
});
windowFrame.addEventListener('pointerup', event => {
  if (drag?.id === event.pointerId) followPointer(event);
});
windowFrame.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  demo.classList.remove('is-dragging');
});

renderPleat();

const chapters = {
  classic: {
    label: 'История 01',
    title: 'Функциональная базовая классика',
    person: 'Прагматичный рационалист',
    copy: 'В первой квартире хочется решить простые вопросы и надолго к ним не возвращаться. Где убрать блики с экрана? Как сохранить ощущение порядка? Спокойная палитра и матовые однотонные полотна помогают собрать интерьер, в котором легко отдыхать.',
    material: 'Молочный, песочный, жемчужный или графитовый. Гладкое полотно и подходящая степень светопропускания. Для чистых линий у окна можно рассмотреть кассетные рулонные шторы UNI.',
    catalog: 'Смотреть рулонные шторы',
    path: 'rulonnye-shtory/'
  },
  rhythm: {
    label: 'История 02',
    title: 'Дом в своём ритме',
    person: 'Одна комната, несколько дел',
    copy: 'Утром у окна работают, а вечером за тем же столом собираются за ужином. Днём шторы помогают смягчить блики на экране, вечером их можно открыть, чтобы снова видеть улицу.',
    material: 'Рулонные шторы «День-Ночь» чередуют прозрачные и плотные полосы. Их положение можно менять в течение дня.',
    image: 'chapter-morning',
    catalog: 'Смотреть шторы «День-Ночь»',
    path: 'rulonnye-shtory-zebra/'
  },
  privacy: {
    label: 'История 03',
    title: 'Право на тишину',
    person: 'Свой вечер в большом городе',
    copy: 'У кого-то утро начинается позже восхода. Кому-то вечером хочется закрыться от света соседних окон. Начните выбор со сценария, в котором вам важнее всего приватность.',
    material: 'Для спальни рассмотрите рулонную ткань BLACK-OUT. Степень затемнения комнаты зависит в том числе от системы и её установки.',
    image: 'chapter-evening',
    catalog: 'Смотреть рулонные ткани',
    path: 'rulonnye-shtory/rulonnye-tkani/'
  },
  self: {
    label: 'История 04',
    title: 'Дом как автопортрет',
    person: 'Интерьер, в котором виден характер',
    copy: 'Любимый цвет можно перенести с керамики или картины на окно. При дневном свете он заметен издалека, а к вечеру меняется вместе с комнатой.',
    material: 'Штора плиссе добавляет окну выраженную складку и меняет рисунок света. Начните с фактуры, затем посмотрите на оттенок рядом со стенами и мебелью.',
    image: 'chapter-color',
    catalog: 'Смотреть шторы плиссе',
    path: 'shtory-plisse/'
  }
};

const dialog = document.querySelector('#chapter-dialog');
const dialogImage = dialog.querySelector('.dialog-image');
const dialogLink = dialog.querySelector('.dialog-link');

document.querySelectorAll('[data-chapter]').forEach(button => {
  button.addEventListener('click', () => {
    const chapter = chapters[button.dataset.chapter];
    dialogImage.style.backgroundImage = chapter.image ? 'var(--' + chapter.image + ')' : 'var(--chapter-url)';
    dialog.querySelector('#dialog-label').textContent = chapter.label;
    dialog.querySelector('#dialog-title').textContent = chapter.title;
    dialog.querySelector('.dialog-person').textContent = chapter.person;
    dialog.querySelector('.dialog-copy').textContent = chapter.copy;
    dialog.querySelector('.dialog-material').textContent = chapter.material;
    dialogLink.href = new URL(chapter.path, 'https://shop.amigo.ru/');
    dialogLink.textContent = chapter.catalog;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
