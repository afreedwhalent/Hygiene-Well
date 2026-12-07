import { areas, careGuides, routines, sources } from './content.js';

const iconPaths = {
  search: '<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4 4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  body: '<circle cx="12" cy="4" r="2"/><path d="M4 8h16M9 8v5l-2 8m8-13v5l2 8m-5-8v2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>',
  book: '<path d="M12 6a7 7 0 0 0-8-2v15a8 8 0 0 1 8 2 8 8 0 0 1 8-2V4a7 7 0 0 0-8 2zm0 0v15"/>',
  hair: '<path d="M5 14v-2a7 7 0 0 1 14 0v2M6 11c4 0 7-2 8-4 1 2 2 3 4 4M8 15c0 3 2 5 4 5s4-2 4-5"/>',
  face: '<circle cx="12" cy="12" r="8"/><path d="M8.5 10h.01m7 0h.01m-6.5 5c1.5 1.5 4.5 1.5 6 0"/>',
  ear: '<path d="M7 10a5.5 5.5 0 1 1 11 0c0 3-3 4-4 7-.4 2-1.5 3-3 3-1.2 0-2-1-2-2m1-7a2.4 2.4 0 1 1 4 2c-1 1-2 1-2 2"/>',
  tooth: '<path d="M12 5c-2-1.7-5-1.5-6.4.2-2.3 2.8-.5 5.7.2 8.1.7 2.6.7 6.7 2.6 6.7 1.7 0 1.3-5.7 3.6-5.7s1.9 5.7 3.6 5.7c1.9 0 1.9-4.1 2.6-6.7.7-2.4 2.5-5.3.2-8.1C17 3.5 14 3.3 12 5Z"/>',
  shower: '<path d="M4 12V7a4 4 0 0 1 8 0v2m-3 3a3 3 0 1 1 6 0m-8 0h10m-8 4v1m3-1v2m3-2v1m-3 4h.01"/>',
  drop: '<path d="M12 3c-2.7 4-6 7.4-6 11.1a6 6 0 0 0 12 0C18 10.4 14.7 7 12 3Z"/><path d="M9 14c.1 1.2.7 2 1.6 2.4"/>',
  hand: '<path d="M8 12V6a1.4 1.4 0 0 1 2.8 0v4-6a1.4 1.4 0 0 1 2.8 0v6-4a1.4 1.4 0 0 1 2.8 0v6-2a1.4 1.4 0 0 1 2.8 0v5.5c0 3.5-2.3 5.5-5.8 5.5-2.8 0-3.8-.7-5.1-2.3L4 13.5a1.5 1.5 0 0 1 2-2.2L8 13"/>',
  nail: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M7.2 12c1.2-2.8 8.4-2.8 9.6 0"/>',
  foot: '<path d="M13 10c2 0 3.2 1.8 2.7 3.8l-1.3 5a3.2 3.2 0 0 1-6.2-1.4l.8-4.5c.4-1.7 2.1-2.9 4-2.9Z"/><circle cx="13" cy="5" r="1.5"/><path d="M9 6.5v.1m8 .6v.1m2 2.4v.1"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2m17-7-1.5 1.5m-11 11L5 19m14 0-1.5-1.5m-11-11L5 5"/>',
  moon: '<path d="M21 13.4A8.8 8.8 0 0 1 10.6 3 8.8 8.8 0 1 0 21 13.4Z"/>',
  activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
};

const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`;
const sourceLink = (key, showOrg = false) => {
  const [org, title, url] = sources[key];
  const shortNames = {
    'American Academy of Dermatology': 'AAD',
    'American Dental Association': 'ADA',
    'World Health Organization': 'WHO',
    'Guy’s and St Thomas’ NHS Foundation Trust': 'NHS',
  };
  const label = showOrg ? `${shortNames[org] ?? org} · ${title}` : title;
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title}, ${org} (opens in a new tab)">${label}</a>`;
};

const map = document.querySelector('#body-map');
const bodyControls = document.querySelector('#body-controls');
const guide = document.querySelector('#guide');
const status = document.querySelector('#selection-status');
const routineTabs = document.querySelector('#routine-tabs');
const routinePanel = document.querySelector('#routine-panel');
const dialogue = document.querySelector('#search-dialog');
const searchOpen = document.querySelector('.search-open');
const searchInput = document.querySelector('#guide-search');
const mobile = matchMedia('(max-width: 760px)');
const careSwitches = document.querySelectorAll('[data-care-switch]');

let activeCare = 'women';
let activeArea = 'hands';
let activeRoutine = 'morning';

const areaFor = (key, care = activeCare) => ({ ...areas[key], ...careGuides[care].areas[key] });
const routinesFor = (care = activeCare) => ({ ...routines, ...careGuides[care].routines });
const careHash = (section, key, care = activeCare) => `#${section}-${key}/${care}`;

document.querySelectorAll('[data-icon]').forEach((element) => {
  element.innerHTML = icon(element.dataset.icon);
});

function drawMap(points) {
  const mapLabels = { teeth: 'Teeth & mouth', skin: 'Skin & bathing' };
  const lines = [];
  const controls = Object.entries(areas).map(([key, area]) => {
    const [side, labelY] = area.map;
    const [x, y] = points[key];
    const left = side.includes('left');
    const reach = side.includes('upper') ? 33 : side.includes('lower') ? 31 : 29;
    const start = left ? reach : 100 - reach;
    const elbow = start + (left ? 4 : -4);
    lines.push(`<path data-line="${key}" d="M ${start} ${labelY} H ${elbow} L ${x} ${y}"/>`);
    return `<div class="map-point ${side}">
      <button class="map-label" type="button" data-area="${key}" aria-pressed="false" style="top:${labelY}%" ${mapLabels[key] ? `aria-label="${mapLabels[key]}"` : ''}>${icon(area.icon)}${key === 'teeth' ? 'Teeth' : key === 'skin' ? 'Skin & bath' : area.label}</button>
      <span class="map-target" aria-hidden="true" data-area="${key}" style="left:${x}%;top:${y}%"></span>
    </div>`;
  });
  bodyControls.innerHTML = `<svg class="leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>${controls.join('')}`;
}

function renderCare() {
  const care = careGuides[activeCare];
  careSwitches.forEach((switcher) => {
    switcher.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.care === activeCare));
    });
  });
  map.setAttribute('aria-label', `${care.label} interactive body map`);
  map.querySelectorAll('[data-avatar]').forEach((avatar) => {
    avatar.hidden = avatar.dataset.avatar !== activeCare;
  });
  drawMap(care.points);
  routineTabs.innerHTML = Object.entries(routinesFor()).map(([key, routine]) =>
    `<button class="routine-tab" type="button" data-routine="${key}" aria-pressed="false"><span>${icon(routine.icon)}</span>${routine.label}</button>`).join('');
}

function renderArea(key, announce = false) {
  const area = areaFor(key);
  const related = area.relatedRoutine;
  activeArea = key;
  map.querySelectorAll('.map-label').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.area === key));
  });
  map.querySelectorAll('.map-target, [data-line]').forEach((element) => {
    element.classList.toggle('active', (element.dataset.area ?? element.dataset.line) === key);
  });
  guide.innerHTML = `
    <div class="guide-top">
      <span class="heading-icon">${icon(area.icon)}</span><h3 id="guide-title" tabindex="-1">${area.label}</h3>
      <span class="frequency">${icon('clock')}${area.timing}</span>
    </div>
    <p class="guide-intro">${area.intro}</p>
    <h4>How to do it</h4>
    <ol class="steps" role="list">${area.steps.map((step, index) => `<li><span class="step-number" aria-hidden="true">${index + 1}</span><span>${step}</span></li>`).join('')}</ol>
    <div class="note">${icon('info')}<p>${area.note}${related ? ` <a class="related-routine" href="${careHash('routine', related)}">View the ${routinesFor()[related].label.toLowerCase()} checklist</a>.` : ''}</p></div>
    <div class="guide-references"><strong>Sources</strong>${area.refs.map((ref) => sourceLink(ref, true)).join('')}</div>
    <button class="back-map" type="button">Back to body map</button>`;
  if (announce) status.textContent = `${careGuides[activeCare].label} guide for ${area.label} selected.`;
}

const dayStamp = () => {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
};

const storageKey = 'hygiene-well:daily-routines';
let checks = { day: dayStamp(), plans: {} };
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.day === checks.day && saved.plans && typeof saved.plans === 'object') checks = saved;
} catch {
  storageAvailable = false;
}

function refreshDay() {
  if (checks.day === dayStamp()) return false;
  checks = { day: dayStamp(), plans: {} };
  return true;
}

function routineChecks(key) {
  const tasks = checks.plans[key];
  return Array.isArray(tasks) ? tasks : [];
}

function saveChecks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(checks));
  } catch {
    storageAvailable = false;
  }
}

function updateProgress() {
  const { tasks } = routinesFor()[activeRoutine];
  const total = tasks.length;
  const done = tasks.filter(([key]) => routineChecks(activeRoutine).includes(key)).length;
  routinePanel.querySelector('.progress-text').textContent = `${done} of ${total} complete`;
  routinePanel.querySelector('progress').value = done;
  const reset = routinePanel.querySelector('.reset-routine');
  reset.setAttribute('aria-disabled', String(!done));
  routinePanel.querySelector('.save-status').textContent = storageAvailable
    ? 'Saved in this browser for today.'
    : 'Progress is available while this page stays open.';
}

function renderRoutine(key) {
  refreshDay();
  const routine = routinesFor()[key];
  activeRoutine = key;
  routineTabs.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.routine === key));
  });
  const tasks = routine.tasks.map(([id, text, area, reference]) => `
    <li><label><input type="checkbox" data-task="${id}" ${routineChecks(key).includes(id) ? 'checked' : ''}><span>${text}</span></label>
    <a href="${careHash('area', area)}">${areaFor(area).label}</a>${reference ? `<span class="routine-source">${sourceLink(reference)}</span>` : ''}</li>`);
  routinePanel.innerHTML = `
    <div class="routine-heading"><div><h3 id="routine-title" tabindex="-1">${routine.label} checklist</h3><p>${routine.description}</p></div>
      <div class="routine-progress"><span class="progress-text" role="status"></span><progress max="${routine.tasks.length}" aria-label="Routine completion"></progress></div>
    </div>
    <ul class="routine-list">${tasks.join('')}</ul>
    <div class="routine-actions"><span class="save-status"></span><button class="reset-routine" type="button">Reset checklist</button></div>`;
  updateProgress();
}

const clean = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function searchEntries(care, tailoredOnly = false) {
  const profile = careGuides[care];
  const entry = (section, key, item, terms, type) => ({
    href: careHash(section, key, care), type, label: item.label, terms: clean(terms),
  });
  const areaKeys = Object.keys(tailoredOnly ? profile.areas : areas);
  const planEntries = Object.entries(tailoredOnly ? profile.routines : routinesFor(care));
  return [
    ...areaKeys.map((key) => {
      const area = areaFor(key, care);
      return entry('area', key, area, `${area.label} ${area.keywords}`, tailoredOnly ? `${profile.label} guide` : 'Body area');
    }),
    ...planEntries.map(([key, plan]) =>
      entry('routine', key, plan, `${plan.label} ${plan.description}`, tailoredOnly ? `${profile.label} routine` : 'Routine')),
  ];
}

function updateSearch() {
  const words = clean(searchInput.value).split(' ').filter(Boolean);
  const otherCare = activeCare === 'women' ? 'men' : 'women';
  const entries = searchEntries(activeCare);
  if (words.length) entries.push(...searchEntries(otherCare, true));
  const matches = entries.filter((item) => words.every((word) => item.terms.includes(word)));
  document.querySelector('#search-results').innerHTML = matches.map((item) =>
    `<li><a href="${item.href}"><span>${item.label}</span><small>${item.type}</small></a></li>`).join('');
  document.querySelector('#no-results').hidden = matches.length !== 0;
}

function markNavigation(section) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const current = link.hash === `#${section}`;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scrollToHeading(heading, container) {
  heading.focus({ preventScroll: true });
  container.scrollIntoView({ block: 'start' });
}

function handleRoute({ scroll = true, announce = false } = {}) {
  const [hash, requestedCare] = location.hash.slice(1).split('/');
  const careChanged = Object.hasOwn(careGuides, requestedCare) && requestedCare !== activeCare;
  if (careChanged) {
    activeCare = requestedCare;
    renderCare();
  }
  const plans = routinesFor();
  const isArea = hash.startsWith('area-') && Object.hasOwn(areas, hash.slice(5));
  const isRoutine = hash.startsWith('routine-') && Object.hasOwn(plans, hash.slice(8));
  const area = isArea ? hash.slice(5) : activeArea;
  const routine = isRoutine ? hash.slice(8) : Object.hasOwn(plans, activeRoutine) ? activeRoutine : 'morning';
  if (careChanged || area !== activeArea) renderArea(area, announce && isArea);
  if (careChanged || routine !== activeRoutine) renderRoutine(routine);
  if (isArea) {
    markNavigation('explore');
    if (scroll) scrollToHeading(guide.querySelector('h3'), guide);
  } else if (isRoutine) {
    markNavigation('routines');
    if (scroll) scrollToHeading(routinePanel.querySelector('h3'), document.querySelector('#routines'));
  } else {
    markNavigation(['routines', 'sources'].includes(hash) ? hash : 'explore');
  }
}

function jumpTo(hash, options) {
  if (location.hash !== hash) history.pushState(null, '', hash);
  handleRoute(options);
}

careSwitches.forEach((switcher) => {
  switcher.addEventListener('click', (event) => {
    const control = event.target.closest('[data-care]');
    if (!control || control.dataset.care === activeCare) return;
    const care = control.dataset.care;
    if (switcher.closest('#routines')) {
      const specialty = activeRoutine === 'period' || activeRoutine === 'beard';
      const routine = specialty ? (care === 'women' ? 'period' : 'beard') : activeRoutine;
      jumpTo(careHash('routine', routine, care), { scroll: false });
    } else {
      jumpTo(careHash('area', activeArea, care), { scroll: false, announce: true });
    }
  });
});

map.addEventListener('click', (event) => {
  const control = event.target.closest('[data-area]');
  if (!control) return;
  let area = control.dataset.area;
  if (control.classList.contains('map-target')) {
    let shortest = Infinity;
    for (const target of map.querySelectorAll('.map-target')) {
      const { left, top, width, height } = target.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - left - width / 2, event.clientY - top - height / 2);
      if (distance >= shortest) continue;
      shortest = distance;
      area = target.dataset.area;
    }
  }
  jumpTo(careHash('area', area), { scroll: mobile.matches, announce: !mobile.matches });
});

guide.addEventListener('click', (event) => {
  if (event.target.closest('.back-map')) {
    scrollToHeading(map.querySelector('.map-label[aria-pressed="true"]'), map);
  }
});

routineTabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-routine]');
  if (button) jumpTo(careHash('routine', button.dataset.routine), { scroll: false });
});

routinePanel.addEventListener('change', (event) => {
  const field = event.target.closest('input[data-task]');
  if (!field) return;
  const newDay = refreshDay();
  const selected = new Set(routineChecks(activeRoutine));
  if (field.checked) selected.add(field.dataset.task);
  else selected.delete(field.dataset.task);
  checks.plans[activeRoutine] = [...selected];
  saveChecks();
  if (newDay) renderRoutine(activeRoutine);
  else updateProgress();
});

routinePanel.addEventListener('click', (event) => {
  const reset = event.target.closest('.reset-routine');
  if (!reset || reset.getAttribute('aria-disabled') === 'true') return;
  checks.plans[activeRoutine] = [];
  saveChecks();
  routinePanel.querySelectorAll('input[data-task]').forEach((field) => { field.checked = false; });
  updateProgress();
});

searchOpen.addEventListener('click', () => {
  searchInput.value = '';
  updateSearch();
  dialogue.showModal();
  searchInput.focus();
});
searchInput.addEventListener('input', updateSearch);
dialogue.querySelector('.close-dialog').addEventListener('click', () => dialogue.close());
dialogue.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  dialogue.close();
});
dialogue.addEventListener('click', (event) => {
  const result = event.target.closest('#search-results a');
  if (!result) return;
  event.preventDefault();
  dialogue.close();
  jumpTo(result.hash);
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('.routine-list a[href^="#area-"], .related-routine');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  jumpTo(link.hash);
});
window.addEventListener('hashchange', () => handleRoute());
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && refreshDay()) renderRoutine(activeRoutine);
});

renderCare();
document.querySelector('#references').innerHTML = Object.keys(sources).map((key) =>
  `<li>${sourceLink(key)}<small>${sources[key][0]}</small></li>`).join('');
renderArea(activeArea);
renderRoutine(activeRoutine);
handleRoute();
