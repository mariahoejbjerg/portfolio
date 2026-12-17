const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const mobileMenu = document.querySelector('#mobile-menu');

function closeMenu() {
  mobileMenu.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  mobileMenu.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  menuClose.focus();
});
menuClose.addEventListener('click', closeMenu);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu();
});

const mobileProjectLayout = window.matchMedia('(max-width: 767px)');

if (document.querySelector('.carousel-wheel')) {
const binders = [
  ['VIBE N - APP', '2026', '#101c2c'], ['ROCOCO WEBSITE', '2026', '#8ca5be'],
  ['HOMIE - APP', '2026', '#345b88'], ['COMING UP...', '—', '#b3c5d8'],
  ['', '', '#253c55'], ['', '', '#6585a4'],
  ['', '', '#1c304f'], ['', '', '#a0b8d0'], ['', '', '#45647a'],
  ['', '', '#7896b5'], ['', '', '#34516e'], ['', '', '#527da8']
];
const availableProjects = {
  0: { name: 'Vibe-N', title: 'VIBE - N', color: '#101c2c', showPreview: true },
  1: { name: 'Rococo', title: 'ROCOCO - WEBSITE', color: '#8ca5be', description: [
    'Rococo er et fiktivt tattoostudie med fokus på tryghed, ro og plads til alle. Formålet med hjemmesiden er at mindske kundernes usikkerhed og gøre kommunikationen mere tydelig.',
    'Gennem designprocessen var der fokus på at skabe en brugervenlig og visuelt indbydende hjemmeside, der afspejler Rococo-stilen.'
  ] },
  2: { name: 'Homie', title: 'HOMIE - APP', color: '#345b88', description: [
    'Homie er en app designet til unge, der bor i fællesskab. Formålet er at gøre hverdagen mere overskuelig og mindske konflikter ved at samle fælles aftaler, opgaver og indkøb ét sted.',
    'Gennem designprocessen var der fokus på at skabe en brugervenlig og overskuelig app, der gør det lettere at bo sammen.'
  ] }
};
const homieFields = [
  ['MÅLGRUPPE', 'Unge, der er flyttet hjemmefra og bor i et bofællesskab. Appen skal gøre det lettere at skabe overblik, koordinere hverdagens praktiske opgaver og kommunikere med hinanden.'],
  ['MIT BIDRAG', 'Jeg har arbejdet med idéudvikling, UI/UX-design, prototyping i Figma og implementering af appen ved hjælp af AI-assisteret kodning.'],
  ['VIGTIGE DELE AF PROCESSEN', 'Gennem brugertest og løbende iterationer arbejdede vi med at skabe en intuitiv og overskuelig oplevelse. Derudover havde jeg fokus på overgangen fra Figma-design til en responsiv webapp.'],
  ['HVAD JEG LÆRTE', 'Jeg fik en større forståelse for, hvordan brugertest og løbende iterationer kan forbedre brugeroplevelsen. Derudover udviklede jeg mine kompetencer inden for samarbejde om design og kode, samt strukturering af figma elementer for at nemmer at overdrage designet til kode.']
];
const vibeFields = [
  ['MÅLGRUPPE', 'Unge med interesse for kultur, events og sociale fællesskaber i Nykøbing Falster. Appen skal gøre det lettere at opdage lokale oplevelser og blive en del af byens kulturliv.'],
  ['MIT BIDRAG', 'Jeg har arbejdet med idéudvikling, visuel identitet og design af appens brugergrænseflade i Figma.'],
  ['VIGTIGE DELE AF PROCESSEN', 'Gennem designprocessen var der særligt fokus på farvesymbolik og anvendelsen af gestaltlovene til at skabe et sammenhængende, ungdommeligt og brugervenligt design.'],
  ['HVAD JEG LÆRTE', 'Jeg udviklede mine kompetencer i Figma og fik en større forståelse for farvesymbolik, gestaltlovene og deres betydning for brugeroplevelsen. Derudover fik jeg en grundlæggende forståelse for kode sprogets opbygning.']
];
const rococoFields = [
  ['MÅLGRUPPE', 'Kvinder over 18 år, der ønsker en personlig tatoveringsoplevelse i trygge og behagelige omgivelser.'],
  ['MIT BIDRAG', 'Jeg har arbejdet med konceptudvikling, visuel identitet, UI/UX-design og udvikling af hjemmesidens brugergrænseflade i figma, samt ai-asisteret kode af hele hjemmesiden.'],
  ['VIGTIGE DELE AF PROCESSEN', 'Jeg tog udgangspunkt i rococoens æstetik og fortolkede den i et moderne digitalt design. Gennem farvevalg, typografi og billedstil arbejdede jeg med at skabe et feminint, roligt og personligt udtryk.'],
  ['HVAD JEG LÆRTE', 'Jeg fik en større forståelse for, hvordan visuelle virkemidler kan påvirke brugerens oplevelse af et brand og være med til at skabe tryghed, tillid og personlighed. Jeg fik en større forståelse for sammenhængen mellem design og kode, samt hvor stor betydning præcise prompts har, når man arbejder med AI-assisteret kodning.']
];
const wheel = document.querySelector('.carousel-wheel');
const carouselStatus = document.querySelector('.carousel-status');
let carouselStep = 0;

binders.forEach(([name, year, color], index) => {
  const slot = document.createElement('div');
  slot.className = 'binder-slot';
  slot.style.setProperty('--angle', `${index * 30}deg`);
  slot.style.setProperty('--binder-color', color);
  const binder = document.createElement('div');
  binder.className = 'binder';
  const spine = document.createElement('div');
  spine.className = 'binder-spine';
  const label = document.createElement('div');
  label.className = 'binder-label';
  const yearText = document.createElement('span');
  yearText.className = 'binder-year';
  yearText.textContent = year;
  const nameText = document.createElement('span');
  nameText.className = 'binder-name';
  nameText.textContent = name;
  label.append(yearText, nameText);
  const ring = document.createElement('div');
  ring.className = 'binder-ring';
  spine.append(label, ring);
  function addProjectButton(face, decorative = false) {
    if (!availableProjects[index]) return;
    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'binder-open-button';
    openButton.setAttribute('aria-label', `Åbn ${availableProjects[index].name} projektmappe`);
    if (decorative) {
      openButton.tabIndex = -1;
      openButton.setAttribute('aria-hidden', 'true');
    }
    openButton.addEventListener('click', () => openProjectBinder(binder, openButton, availableProjects[index]));
    face.append(openButton);
  }
  addProjectButton(spine);
  binder.append(spine);
  ['binder-side', 'binder-side binder-side-right', 'binder-top', 'binder-back'].forEach(className => {
    const face = document.createElement('div');
    face.className = className;
    if (className.startsWith('binder-side')) addProjectButton(face, true);
    binder.append(face);
  });
  slot.append(binder);
  wheel.append(slot);
});

function rotateCarousel(direction) {
  carouselStep += direction;
  wheel.style.setProperty('--rotation', `${-carouselStep * 30}deg`);
  const index = ((carouselStep % binders.length) + binders.length) % binders.length;
  carouselStatus.textContent = binders[index][0] || `Ringbind ${index + 1}`;
}
document.querySelector('.carousel-previous').addEventListener('click', () => rotateCarousel(-1));
document.querySelector('.carousel-next').addEventListener('click', () => rotateCarousel(1));

const carouselViewport = document.querySelector('.carousel-viewport');
let swipeStart = null;

function finishSwipe(x, y) {
  if (!swipeStart) return;
  const deltaX = x - swipeStart.x;
  const deltaY = y - swipeStart.y;
  swipeStart = null;
  if (Math.abs(deltaX) >= 30 && Math.abs(deltaX) > Math.abs(deltaY)) {
    lastSwipeAt = Date.now();
    rotateCarousel(deltaX < 0 ? 1 : -1);
  }
}

carouselViewport.addEventListener('touchstart', (event) => {
  if (event.touches.length !== 1) { swipeStart = null; return; }
  const touch = event.touches[0];
  swipeStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });
carouselViewport.addEventListener('touchend', (event) => {
  if (event.changedTouches.length !== 1) { swipeStart = null; return; }
  const touch = event.changedTouches[0];
  finishSwipe(touch.clientX, touch.clientY);
}, { passive: true });
carouselViewport.addEventListener('touchcancel', () => { swipeStart = null; });

carouselViewport.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.pointerType !== 'mouse' || event.button !== 0) return;
  swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  if (!event.target.closest('.binder-open-button')) carouselViewport.setPointerCapture(event.pointerId);
});
carouselViewport.addEventListener('pointerup', (event) => {
  if (event.pointerType !== 'mouse' || !swipeStart || event.pointerId !== swipeStart.id) return;
  finishSwipe(event.clientX, event.clientY);
});
carouselViewport.addEventListener('pointercancel', (event) => {
  if (event.pointerType === 'mouse') swipeStart = null;
});

const projectsSection = document.querySelector('.projects');
const projectsOverview = document.querySelector('.projects-overview');
const openProject = document.querySelector('.open-project');
const projectBack = document.querySelector('.project-back');
const openBinder = document.querySelector('.open-binder');
const openBinderViewport = document.querySelector('.open-binder-viewport');
const projectPageLeft = document.querySelector('.project-page-left');
const projectDescription = projectPageLeft.querySelector('.vibe-description');
const defaultProjectDescription = Array.from(projectDescription.querySelectorAll('p'), (paragraph) => paragraph.textContent);
const projectPageRight = document.querySelector('.project-page-right');
const projectFields = projectPageRight.querySelector('.page-fields');
const defaultProjectFields = Array.from(projectFields.children, (field) => [field.firstChild.textContent, field.querySelector('p').textContent]);
const pageNumber = document.querySelector('.project-page-number');
const previousPage = document.querySelector('.project-page-previous');
const nextPage = document.querySelector('.project-page-next');
let lastOpenButton = null;
let openingProject = false;
let lastSwipeAt = 0;
let currentProjectPage = 1;

function renderProjectPage(page) {
  currentProjectPage = page;
  const right = page === 2;
  openBinder.classList.toggle('show-right', right);
  openBinderViewport.classList.toggle('show-right', right);
  projectPageLeft.inert = mobileProjectLayout.matches && right;
  projectPageRight.inert = mobileProjectLayout.matches && !right;
  pageNumber.textContent = right ? '2 / 2' : '1 / 2';
  previousPage.disabled = !right;
  nextPage.disabled = right;
}
mobileProjectLayout.addEventListener('change', () => renderProjectPage(currentProjectPage));

function showProjectPage(page) {
  if (page !== currentProjectPage) renderProjectPage(page);
}

function openProjectBinder(binder, button, project) {
  if (openingProject || Date.now() - lastSwipeAt < 400) return;
  openingProject = true;
  lastOpenButton = binder.querySelector('.binder-spine .binder-open-button') || button;
  openBinder.setAttribute('aria-label', `${project.name} projektmappe`);
  openBinder.style.setProperty('--open-binder-color', project.color);
  openBinder.querySelector('h3').textContent = project.title;
  const description = project.description || defaultProjectDescription;
  projectDescription.querySelectorAll('p').forEach((paragraph, index) => {
    paragraph.textContent = description[index];
  });
  projectDescription.hidden = false;
  openBinder.querySelector('.vibe-n-preview').hidden = !project.showPreview;
  openBinder.querySelector('.vibe-project-cta').hidden = !project.showPreview;
  const isHomie = project.name === 'Homie';
  const isVibe = project.name === 'Vibe-N';
  const isRococo = project.name === 'Rococo';
  openBinder.querySelector('.rococo-preview').hidden = !isRococo;
  openBinder.querySelector('.rococo-project-cta').hidden = !isRococo;
  openBinder.querySelector('.homie-preview').hidden = !isHomie;
  openBinder.querySelector('.homie-project-cta').hidden = !isHomie;
  projectPageLeft.classList.toggle('has-homie-description', isHomie);
  const fields = isHomie ? homieFields : isVibe ? vibeFields : isRococo ? rococoFields : defaultProjectFields;
  Array.from(projectFields.children).forEach((field, index) => {
    field.firstChild.textContent = fields[index][0];
    field.querySelector('p').textContent = fields[index][1];
  });
  projectFields.classList.toggle('has-details', isHomie || isVibe || isRococo);
  projectPageRight.classList.toggle('has-homie-content', isHomie);
  binder.classList.add('is-opening');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    projectsOverview.hidden = true;
    projectsSection.classList.add('is-open');
    renderProjectPage(1);
    openProject.hidden = false;
    binder.classList.remove('is-opening');
    projectBack.focus({ preventScroll: true });
    openBinderViewport.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'instant' : 'smooth' });
    openingProject = false;
  }, reducedMotion ? 0 : 500);
}

projectBack.addEventListener('click', () => {
  openProject.hidden = true;
  projectsSection.classList.remove('is-open');
  projectsOverview.hidden = false;
  if (lastOpenButton) lastOpenButton.focus();
});
previousPage.addEventListener('click', () => showProjectPage(1));
nextPage.addEventListener('click', () => showProjectPage(2));

let pageSwipeStart = null;
openBinder.addEventListener('touchstart', (event) => {
  if (event.touches.length !== 1) return;
  pageSwipeStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
openBinder.addEventListener('touchend', (event) => {
  if (!pageSwipeStart || event.changedTouches.length !== 1) return;
  const dx = event.changedTouches[0].clientX - pageSwipeStart.x;
  const dy = event.changedTouches[0].clientY - pageSwipeStart.y;
  pageSwipeStart = null;
  if (Math.abs(dx) >= 30 && Math.abs(dx) > Math.abs(dy)) showProjectPage(dx < 0 ? 2 : 1);
}, { passive: true });
openBinder.addEventListener('touchcancel', () => { pageSwipeStart = null; });
}

const wordStripTrack = document.querySelector('.word-strip-track');
const wordStripList = document.querySelector('.word-strip-list');
if (wordStripTrack && wordStripList) {
  const repeatedWordStrip = wordStripList.cloneNode(true);
  repeatedWordStrip.setAttribute('aria-hidden', 'true');
  wordStripTrack.append(repeatedWordStrip);
  wordStripTrack.classList.add('is-looping');
}

document.querySelectorAll('.featured-project').forEach((section) => {
  const viewport = section.querySelector('.featured-viewport');
  const binder = section.querySelector('.featured-binder');
  const leftPage = section.querySelector('.featured-page-left');
  const rightPage = section.querySelector('.featured-page-right');
  const previous = section.querySelector('.project-page-previous');
  const next = section.querySelector('.project-page-next');
  const status = section.querySelector('.featured-pagination span');
  let page = 1;
  let start = null;

  function showPage(number) {
    page = number;
    const right = page === 2;
    binder.classList.toggle('show-right', right);
    viewport.classList.toggle('show-right', right);
    leftPage.inert = mobileProjectLayout.matches && right;
    rightPage.inert = mobileProjectLayout.matches && !right;
    previous.disabled = !right;
    next.disabled = right;
    status.textContent = `${page} / 2`;
  }

  previous.addEventListener('click', () => showPage(1));
  next.addEventListener('click', () => showPage(2));
  mobileProjectLayout.addEventListener('change', () => showPage(page));
  binder.addEventListener('touchstart', (event) => {
    if (event.touches.length === 1) start = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  binder.addEventListener('touchend', (event) => {
    if (!start || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    start = null;
    if (Math.abs(dx) >= 30 && Math.abs(dx) > Math.abs(dy)) showPage(dx < 0 ? 2 : 1);
  }, { passive: true });
  binder.addEventListener('touchcancel', () => { start = null; });
  showPage(1);
});

document.querySelectorAll('.skills-strips button').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('is-folding')) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showFold = !window.matchMedia('(max-width: 767px)').matches;
    const status = document.querySelector('.skills-status');
    const label = button.querySelector('span').textContent;
    button.classList.add('is-folding');

    window.setTimeout(() => {
      button.classList.add('is-torn');
      window.setTimeout(() => {
        button.hidden = true;
        if (status) status.textContent = `${label} er revet af.`;
      }, reducedMotion ? 0 : 650);
    }, reducedMotion || !showFold ? 0 : 200);
  });
});

document.querySelectorAll('.about-accordion details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    item.parentElement.querySelectorAll('details').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});
