'use strict';
const maps2={"Archipelago": [{"label": "Yellow + Green", "file": "images/maps/2v2/archipelago.png"}], "Black Forest": [{"label": "Blue + Green", "file": "images/maps/2v2/black-forest-blue-green.png"}, {"label": "Orange + Green", "file": "images/maps/2v2/black-forest-orange-green.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/black-forest-red-blue.png"}, {"label": "Red + Orange", "file": "images/maps/2v2/black-forest-red-orange.png"}], "Caldera": [{"label": "Blue + Green", "file": "images/maps/2v2/caldera-blue-green.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/caldera-red-blue.png"}, {"label": "Yellow + Green", "file": "images/maps/2v2/caldera-yellow-green.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/caldera-yellow-red.png"}], "Emerald Jungle": [{"label": "Blue + Green", "file": "images/maps/2v2/emerald-jungle-blue-green.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/emerald-jungle-red-blue.png"}, {"label": "Yellow + Green", "file": "images/maps/2v2/emerald-jungle-yellow-green.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/emerald-jungle-yellow-red.png"}], "Frostpeak": [{"label": "Blue + Green", "file": "images/maps/2v2/frostpeak-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/frostpeak-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/frostpeak-red-blue.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/frostpeak-yellow-red.png"}], "Heartland": [{"label": "Blue + Green", "file": "images/maps/2v2/heartland-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/heartland-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/heartland-red-blue.png"}, {"label": "Red + Yellow", "file": "images/maps/2v2/heartland-red-yellow.png"}], "Mirefen": [{"label": "Blue + Green", "file": "images/maps/2v2/mirefen-blue-green.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/mirefen-red-blue.png"}, {"label": "Yellow + Green", "file": "images/maps/2v2/mirefen-yellow-green.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/mirefen-yellow-red.png"}], "Oasis": [{"label": "Blue + Green", "file": "images/maps/2v2/oasis-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/oasis-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/oasis-red-blue.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/oasis-yellow-red.png"}], "Riverlands": [{"label": "Blue + Green", "file": "images/maps/2v2/riverlands-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/riverlands-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/riverlands-red-blue.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/riverlands-yellow-red.png"}], "Sakura Vale": [{"label": "Blue + Green", "file": "images/maps/2v2/sakura-vale-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/sakura-vale-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/sakura-vale-red-blue.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/sakura-vale-yellow-red.png"}], "Savanna": [{"label": "Blue + Green", "file": "images/maps/2v2/savanna-blue-green.png"}, {"label": "Green + Yellow", "file": "images/maps/2v2/savanna-green-yellow.png"}, {"label": "Red + Blue", "file": "images/maps/2v2/savanna-red-blue.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/savanna-yellow-red.png"}], "Violet Highway": [{"label": "Blue + Green", "file": "images/maps/2v2/violet-highway-blue-green.png"}, {"label": "Yellow + Red", "file": "images/maps/2v2/violet-highway-yellow-red.png"}]},names=['Savanna','Heartland','Oasis','Black Forest','Riverlands','Archipelago','Frostpeak','Caldera','Emerald Jungle','Mirefen','Sakura Vale','Violet Highway'];

const landing = document.querySelector('#landing');
const catalog = document.querySelector('#catalog');
const mapGrid = document.querySelector('#maps');
const search = document.querySelector('#search');
const viewer = document.querySelector('#viewer');
const viewerContent = document.querySelector('#viewer-content');
const viewerMap = document.querySelector('.viewer-map');
const viewerImage = document.querySelector('#full');
const viewerArtFrame = document.querySelector('.viewer-art-frame');
const viewerError = document.querySelector('#viewer-error');
const viewerNavigation = document.querySelector('#viewer-navigation');
const viewerOptionLabel = document.querySelector('#viewer-option-label');
const viewerCounter = document.querySelector('#viewer-counter');
const guideToggle = document.querySelector('#guide-toggle');
const openingPanel = document.querySelector('#opening-panel');
const openingSummary = document.querySelector('#opening-summary');
const stepList = document.querySelector('#opening-steps');
const translations = {
  home: ['Territories Atlas — home', 'Territories Atlas — главная'],
  language: ['Language', 'Язык'],
  heroDescription: ['Opening routes and full layouts for every map. Pick a mode to start.', 'Стартовые маршруты и полные схемы всех карт. Выбери режим.'],
  modeSelect: ['Select a game mode', 'Выбрать режим игры'],
  soloSelect: ['Explore 1 versus 1 maps', 'Открыть карты 1 на 1'], teamSelect: ['Explore 2 versus 2 maps', 'Открыть карты 2 на 2'],
  soloMode: ['1 vs 1', '1 на 1'], teamMode: ['2 vs 2', '2 на 2'],
  soloSubtitle: ['Duel maps with a timed opening for each side', 'Дуэльные карты с таймингом старта за обе стороны'],
  teamSubtitle: ['Team maps for every pair of starting colors', 'Командные карты для каждой пары цветов'],
  soloCount: ['12 maps, 24 openings', '12 карт, 24 дебюта'], teamCount: ['12 maps, 40 layouts', '12 карт, 40 схем'],
  allModes: ['← All modes', '← Все режимы'], search: ['Search maps', 'Поиск карт'],
  placeholder: ['Search maps', 'Найти карту'], empty: ['No maps match that name. Clear the search to see all maps.', 'Нет карт с таким названием. Очисти поиск, чтобы увидеть все.'],
  soloCollection: ['Pick a map and a side to see its opening steps.', 'Выбери карту и сторону, чтобы увидеть стартовые шаги.'],
  teamCollection: ['Pick a map and your team colors to see the layout.', 'Выбери карту и цвета команды, чтобы открыть схему.'],
  soloTitle: ['1 vs 1 maps', 'Карты 1 на 1'], teamTitle: ['2 vs 2 maps', 'Карты 2 на 2'],
  preview: ['Map preview', 'Превью карты'],
  left: ['Left side', 'Левая сторона'], right: ['Right side', 'Правая сторона'],
  leftSide: ['Left side', 'Левая сторона'], rightSide: ['Right side', 'Правая сторона'],
  topSide: ['Top side', 'Верхняя сторона'], bottomSide: ['Bottom side', 'Нижняя сторона'],
  viewMap: ['View map', 'Открыть карту'],
  previousLayout: ['Previous layout', 'Предыдущая схема'], nextLayout: ['Next layout', 'Следующая схема'],
  Blue: ['Blue', 'Синий'], Green: ['Green', 'Зелёный'], Yellow: ['Yellow', 'Жёлтый'],
  Red: ['Red', 'Красный'], Orange: ['Orange', 'Оранжевый'],
  footer: ['Territories Atlas is an unofficial fan guide to Roblox Territories.', 'Territories Atlas — неофициальный фанатский гайд по Roblox Territories.'],
  close: ['Close', 'Закрыть'],
  resolution: ['Full-size map image', 'Карта в полном размере'],
  openOriginal: ['Open original image', 'Открыть оригинал'],
  missing: ['The map image did not load. Open the original image or try again later.', 'Картинка карты не загрузилась. Открой оригинал или попробуй позже.'],
  openingSteps: ['Opening steps', 'Стартовые шаги'], hideSteps: ['Hide steps', 'Скрыть шаги'],
  second: ['s', 'с'], ready: ['ready at', 'готово к'], arrive: ['arrives at', 'прибытие к'],
};
let language = 'en';
try { if (localStorage.getItem('atlas-language') === 'ru') language = 'ru'; } catch {}
let activeMode = null;
let openSelection = null;
let refreshCatalogOnClose = false;

function t(key) {
  return translations[key][language === 'ru' ? 1 : 0];
}

const teamSideLabels = {
  'Blue + Green': 'rightSide', 'Red + Blue': 'topSide',
  'Green + Yellow': 'bottomSide', 'Yellow + Green': 'bottomSide', 'Orange + Green': 'bottomSide',
  'Red + Yellow': 'leftSide', 'Yellow + Red': 'leftSide', 'Red + Orange': 'leftSide',
};

function getOptions(name) {
  if (activeMode === '1v1') {
    return ['left', 'right'].map(side => ({ side, file: openingGuides[name][side].file }));
  }
  const options = maps2[name] || [];
  if (name === 'Archipelago' || name === 'Sakura Vale') {
    return options.slice(0, 1).map(option => ({ ...option, sideLabel: 'viewMap' }));
  }
  if (name === 'Violet Highway') {
    return options.map(option => ({ ...option, sideLabel: option.label === 'Blue + Green' ? 'leftSide' : 'rightSide' }));
  }
  return options.map(option => ({ ...option, sideLabel: teamSideLabels[option.label] }));
}

function optionName(option) {
  const key = option.side || option.sideLabel;
  return key ? t(key) : option.label.split(' + ').map(color => t(color)).join(' + ');
}

function timeLabel(seconds) {
  return `${seconds.toLocaleString(language, { maximumFractionDigits: 2 })} ${t('second')}`;
}

function renderOpening() {
  const { name, options, index } = openSelection;
  const opening = openingGuides[name];
  openingSummary.textContent = opening.summary[language];
  const steps = document.createDocumentFragment();
  opening[options[index].side].steps.forEach((step, index) => {
    const row = document.createElement('li');
    row.className = 'opening-step';
    const number = document.createElement('span');
    number.className = 'step-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const order = document.createElement('div');
    const code = document.createElement('span');
    code.className = `step-code code-${step.code[0]}`;
    code.textContent = step.code;
    const time = document.createElement('span');
    time.className = 'step-time';
    time.textContent = timeLabel(step.at);
    order.append(code, time);
    const details = document.createElement('div');
    const route = document.createElement('span');
    route.className = 'step-route';
    route.textContent = step.route[language];
    const action = document.createElement('span');
    action.className = 'step-action';
    const result = /^[BP]/.test(step.code) ? 'ready' : 'arrive';
    action.textContent = step.description[language] + (step.ready === null ? '' : ` · ${t(result)} ${timeLabel(step.ready)}`);
    details.append(route, action);
    row.append(number, order, details);
    steps.append(row);
  });
  stepList.replaceChildren(steps);
}

function setOpeningVisible(visible) {
  openingPanel.hidden = !visible;
  guideToggle.setAttribute('aria-expanded', String(visible));
  guideToggle.textContent = t(visible ? 'hideSteps' : 'openingSteps');
  if (visible) renderOpening();
}

function updateViewerLabels() {
  if (!openSelection) return;
  const { name, options, index, mode } = openSelection;
  const label = optionName(options[index]);
  document.querySelector('#view-side').textContent = `${mode === '1v1' ? t('soloMode') : t('teamMode')}, ${label}`;
  viewerOptionLabel.textContent = label;
  viewerCounter.textContent = `${index + 1} / ${options.length}`;
  viewerImage.alt = `${name} — ${label}`;
  viewerError.textContent = t('missing');
  if (!openingPanel.hidden) renderOpening();
  guideToggle.textContent = t(openingPanel.hidden ? 'openingSteps' : 'hideSteps');
}

function displayViewerOption() {
  const { options, index } = openSelection;
  const option = options[index];
  viewerNavigation.hidden = options.length <= 1;
  viewerImage.hidden = false;
  viewerArtFrame.hidden = false;
  viewerError.style.display = 'none';
  viewerImage.src = option.file;
  document.querySelector('#open').href = option.file;
  updateViewerLabels();
  viewerContent.scrollTop = 0;
}

function openViewer(name, options, index, opener) {
  openSelection = { name, options, index, opener, mode: activeMode };
  document.querySelector('#view-title').textContent = name;
  guideToggle.hidden = activeMode !== '1v1';
  setOpeningVisible(false);
  viewer.showModal();
  displayViewerOption();
}

function navigateViewer(step) {
  if (!viewer.open || openSelection.options.length <= 1) return;
  const count = openSelection.options.length;
  openSelection.index = (openSelection.index + step + count) % count;
  displayViewerOption();
}

viewerImage.addEventListener('error', () => {
  viewerImage.hidden = true;
  viewerArtFrame.hidden = true;
  viewerError.style.display = 'block';
  viewerError.textContent = t('missing');
});

function thumbPath(file) {
  return file.replace('images/maps/', 'images/thumbs/').replace(/\.png$/, '.jpg');
}

function teamDots(option) {
  const source = (option.label || option.file.split('/').pop()).toLowerCase();
  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Orange']
    .filter(color => source.includes(color.toLowerCase()))
    .sort((a, b) => source.indexOf(a.toLowerCase()) - source.indexOf(b.toLowerCase()));
  const dots = document.createElement('span');
  dots.className = 'dots';
  dots.setAttribute('aria-hidden', 'true');
  colors.forEach(color => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.dataset.c = color;
    dots.append(dot);
  });
  return dots;
}

function createMapCard(name, options) {
  const card = document.createElement('article');
  card.className = 'map-card';

  const imageContainer = document.createElement('button');
  imageContainer.type = 'button';
  imageContainer.className = 'thumb-container thumb-button';
  imageContainer.dataset.mapPreview = name;
  imageContainer.setAttribute('aria-label', `${t('viewMap')} · ${name}`);
  imageContainer.addEventListener('click', () => openViewer(name, options, 0, imageContainer));
  const thumbnail = document.createElement('img');
  thumbnail.className = 'map-thumb';
  thumbnail.loading = 'lazy';
  thumbnail.src = thumbPath(options[0].file);
  thumbnail.alt = `${name} — ${t('preview')}`;

  const fallback = document.createElement('div');
  fallback.className = 'map-fallback';
  const compass = document.createElement('span');
  compass.className = 'compass';
  compass.textContent = '✧';
  compass.setAttribute('aria-hidden', 'true');
  const fallbackText = document.createElement('span');
  fallbackText.textContent = t('preview');
  fallback.append(compass, fallbackText);
  thumbnail.addEventListener('error', () => {
    thumbnail.hidden = true;
    fallback.style.display = 'flex';
  }, { once: true });
  const imageFrame = document.createElement('div');
  imageFrame.className = 'map-art-frame';
  imageFrame.append(thumbnail);
  imageContainer.append(imageFrame, fallback);

  const body = document.createElement('div');
  body.className = 'map-body';
  const title = document.createElement('h2');
  title.className = 'map-name';
  title.textContent = name;
  const actions = document.createElement('div');
  actions.className = 'map-actions';
  options.forEach((x, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn team-choice';
    button.dataset.mapFile = x.file;
    button.append(teamDots(x), optionName(x));
    button.addEventListener('click', () => openViewer(name, options, index, button));
    actions.append(button);
  });

  body.append(title, actions);
  card.append(imageContainer, body);
  return card;
}

function renderMaps() {
  if (!activeMode) return;
  const term = search.value.trim().toLocaleLowerCase();
  const matchingNames = names.filter(x => x.toLocaleLowerCase().includes(term) && getOptions(x).length > 0);
  const fragment = document.createDocumentFragment();
  matchingNames.forEach(x => fragment.append(createMapCard(x, getOptions(x))));
  mapGrid.replaceChildren(fragment);
  document.querySelector('#empty').hidden = matchingNames.length !== 0;
}

function showCatalog(mode) {
  activeMode = mode;
  document.body.dataset.mode = mode;
  landing.hidden = true;
  catalog.hidden = false;
  search.value = '';
  updateCatalogLabels();
  renderMaps();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showLanding() {
  activeMode = null;
  delete document.body.dataset.mode;
  catalog.hidden = true;
  landing.hidden = false;
  mapGrid.replaceChildren();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function updateCatalogLabels() {
  const solo = activeMode === '1v1';
  document.querySelector('#catalog-eyebrow').textContent = t(solo ? 'soloCollection' : 'teamCollection');
  document.querySelector('#catalog-title').textContent = t(solo ? 'soloTitle' : 'teamTitle');
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  try { localStorage.setItem('atlas-language', language); } catch {}
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  search.placeholder = t('placeholder');
  if (activeMode) {
    updateCatalogLabels();
    if (viewer.open) refreshCatalogOnClose = true;
    else renderMaps();
  }
  updateViewerLabels();
}

document.querySelectorAll('.mode-card').forEach(x => {
  x.addEventListener('click', () => showCatalog(x.dataset.mode));
});
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
document.querySelector('#backmode').addEventListener('click', showLanding);
document.querySelector('#brand').addEventListener('click', x => { x.preventDefault(); showLanding(); });
document.querySelector('#viewer-prev').addEventListener('click', () => navigateViewer(-1));
document.querySelector('#viewer-next').addEventListener('click', () => navigateViewer(1));
viewer.addEventListener('keydown', event => {
  if (viewerNavigation.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  navigateViewer(event.key === 'ArrowLeft' ? -1 : 1);
});
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', x => { if (x.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => {
  if (viewer.open) return;
  if (refreshCatalogOnClose) {
    renderMaps();
    const { mapFile, mapPreview } = openSelection.opener.dataset;
    const opener = [...mapGrid.querySelectorAll('[data-map-file], [data-map-preview]')]
      .find(button => mapFile ? button.dataset.mapFile === mapFile : button.dataset.mapPreview === mapPreview);
    (opener || search).focus();
    refreshCatalogOnClose = false;
  }
  openSelection = null;
});
guideToggle.addEventListener('click', () => {
  const reveal = openingPanel.hidden;
  setOpeningVisible(reveal);
  viewerContent.scrollTop = reveal ? viewerMap.offsetHeight : 0;
});
search.addEventListener('input', renderMaps);
setLanguage(language);

// Hero background: a territory graph that red and blue capture from opposite sides.
(function drawNetwork() {
  const svg = document.querySelector('#network');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const cols = 17, rows = 10, gap = 100, reach = 5;
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  svg.setAttribute('viewBox', `0 0 ${(cols - 1) * gap + 100} ${(rows - 1) * gap + 100}`);

  const nodes = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 50 + c * gap + (rand() - .5) * 56 + (r % 2 ? gap / 2 : 0);
      const y = 50 + r * gap + (rand() - .5) * 56;
      nodes.push({ x, y, r, c, edges: [] });
    }
  }
  const at = (r, c) => (r >= 0 && r < rows && c >= 0 && c < cols ? nodes[r * cols + c] : null);
  const edges = [];
  const link = (a, b) => { if (a && b) { edges.push([a, b]); a.edges.push(b); b.edges.push(a); } };
  nodes.forEach(n => {
    if (rand() > .18) link(n, at(n.r, n.c + 1));
    if (rand() > .25) link(n, at(n.r + 1, n.c + (n.r % 2 ? 1 : 0)));
    if (rand() > .55) link(n, at(n.r + 1, n.c - (n.r % 2 ? 0 : 1)));
  });

  const capitals = { red: at(4, 1), blue: at(5, cols - 3) };
  Object.entries(capitals).forEach(([team, start]) => {
    const queue = [[start, 0]];
    start[team] = 0;
    while (queue.length) {
      const [node, d] = queue.shift();
      if (d >= reach) continue;
      node.edges.forEach(next => { if (next[team] === undefined) { next[team] = d + 1; queue.push([next, d + 1]); } });
    }
  });
  nodes.forEach(n => {
    const red = n.red ?? Infinity, blue = n.blue ?? Infinity;
    if (red === blue) return;
    n.owner = red < blue ? 'red' : 'blue';
    n.dist = Math.min(red, blue);
  });

  const frag = document.createDocumentFragment();
  edges.forEach(([a, b]) => {
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
    line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
    if (a.owner && a.owner === b.owner) {
      line.classList.add('owned');
      line.dataset.owner = a.owner;
      line.style.setProperty('--d', `${.4 + Math.max(a.dist, b.dist) * .32}s`);
    }
    frag.append(line);
  });
  nodes.forEach(n => {
    const circle = document.createElementNS(NS, 'circle');
    const radius = n.dist === 0 ? 24 : 13;
    circle.setAttribute('cx', n.x); circle.setAttribute('cy', n.y); circle.setAttribute('r', radius);
    circle.style.setProperty('--r0', `${radius}px`);
    if (n.owner) {
      circle.dataset.owner = n.owner;
      circle.style.setProperty('--d', `${.3 + n.dist * .32}s`);
      if (n.dist === 0) circle.classList.add('capital');
    }
    frag.append(circle);
  });
  svg.append(frag);
})();
