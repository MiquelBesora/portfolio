//rutes relatives per si el portfolio penja dins d'una carpeta
const JSON_FILES = {
  profile: 'data/profile.json',
  skills: 'data/skills.json',
  hobbies: 'data/hobbies.json',
  projects: 'data/projects.json',
  education: 'data/education.json'
};

const PLACEHOLDER_IMAGE = 'img/placeholder.svg';

const state = {
  category: '',
  technologies: [],
  query: '',
  projects: []
};

function createTextElement(tag, text = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

//enllaços externs: target nou, rel i avís per a lectors
function createLink(label, url) {
  const link = createTextElement('a', label);
  link.href = String(url);
  const external = String(url).startsWith('https://') || String(url).startsWith('http://');
  if (external) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.appendChild(createTextElement('span', " (s'obre en una pestanya nova)", 'sr-only'));
  }
  return link;
}

//si falla, placeholder; el flag evita que el placeholder torni a fallar en bucle
function createImage(src, alt) {
  const image = document.createElement('img');
  let usingPlaceholder = !src;
  image.loading = 'lazy';
  image.src = src || PLACEHOLDER_IMAGE;
  image.alt = alt || 'Imatge de mostra';
  image.addEventListener('error', () => {
    if (usingPlaceholder) return;
    usingPlaceholder = true;
    image.src = PLACEHOLDER_IMAGE;
    image.alt = 'Imatge de mostra';
  }, { once: true });
  return image;
}

function setSectionVisibility(sectionId, visible) {
  const section = document.getElementById(sectionId);
  const menuItem = document.querySelector('[data-section="' + sectionId + '"]');
  if (section) section.hidden = !visible;
  if (menuItem) menuItem.hidden = !visible;
}

//projectes no segueix el patró d'ids, per això aquest cas a part
function showSectionError(sectionId, fileName) {
  const contentId = sectionId === 'projectes' ? 'projects-grid' : sectionId + '-content';
  const controlsId = sectionId === 'projectes' ? 'project-controls' : sectionId + '-controls';
  const container = document.getElementById(contentId);
  const controls = document.getElementById(controlsId);
  const message = `No s'ha pogut carregar ${fileName}. Revisa que el JSON sigui vàlid (comes, cometes...).`;
  if (container) container.replaceChildren(createTextElement('p', message, 'notice'));
  if (controls) controls.hidden = true;
  setSectionVisibility(sectionId, true);
}

//si falla, null i que cada secció ho pinti com vulgui
async function loadJson(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('La resposta del servidor no és correcta');
    }
    return await response.json();
  } catch {
    return null;
  }
}

function createHeroPhoto(profile) {
  if (!profile.photo) return null;
  const figure = createTextElement('figure', '', 'hero-photo');
  figure.appendChild(createImage(profile.photo, `Retrat de ${profile.name}`));
  return figure;
}

function createContactList(profile) {
  const list = createTextElement('ul', '', 'contact-list');
  if (profile.email) {
    const item = createTextElement('li');
    item.appendChild(createLink(profile.email, 'mailto:' + profile.email));
    list.appendChild(item);
  }
  asArray(profile.links).forEach((link) => {
    if (!link || !link.label || !link.url) return;
    const item = createTextElement('li');
    item.appendChild(createLink(link.label, link.url));
    list.appendChild(item);
  });
  if (profile.cv) {
    const item = createTextElement('li');
    item.appendChild(createLink('CV (PDF)', profile.cv));
    list.appendChild(item);
  }
  return list;
}

function renderContact(profile) {
  const container = document.getElementById('contacte-content');
  const list = createContactList(profile);
  container.replaceChildren(list);
  setSectionVisibility('contacte', list.children.length > 0);
}

function renderProfile(profile) {
  if (!profile || !profile.name) {
    showSectionError('presentacio', JSON_FILES.profile);
    return;
  }
  document.getElementById('profile-name').textContent = profile.name;
  const container = document.getElementById('presentacio-content');
  container.replaceChildren();
  const photo = createHeroPhoto(profile);
  //sense foto el css ja ho posa a una columna
  container.classList.toggle('hero-no-photo', !photo);
  if (photo) container.appendChild(photo);
  const info = createTextElement('div', '', 'hero-info');
  if (profile.headline) info.appendChild(createTextElement('p', profile.headline, 'headline'));
  if (profile.location) info.appendChild(createTextElement('p', profile.location, 'location'));
  asArray(profile.about).forEach((paragraph) => {
    info.appendChild(createTextElement('p', paragraph));
  });
  container.appendChild(info);
  setSectionVisibility('presentacio', true);
  renderContact(profile);
}

//els punts són decoració; el nivell real va en sr-only
function createLevel(level) {
  const wrapper = createTextElement('span', '', 'skill-level');
  const dots = createTextElement('span', '', 'level-dots');
  const validLevel = Number.isInteger(level) && level >= 1 && level <= 5 ? level : 0;
  dots.setAttribute('aria-hidden', 'true');
  for (let index = 1; index <= 5; index += 1) {
    const filled = index <= validLevel;
    dots.appendChild(createTextElement('span', filled ? '●' : '○', filled ? 'dot-filled' : 'dot'));
  }
  wrapper.appendChild(dots);
  if (validLevel > 0) {
    wrapper.appendChild(createTextElement('span', `Nivell ${validLevel} de 5`, 'sr-only'));
  }
  return wrapper;
}

function createSkillGroup(group) {
  const card = createTextElement('div', '', 'skill-group');
  card.appendChild(createTextElement('h3', group.category));
  const list = createTextElement('ul', '', 'skill-list');
  asArray(group.items).forEach((item) => {
    if (!item || !item.name) return;
    const row = createTextElement('li', '', 'skill-item');
    row.appendChild(createTextElement('span', item.name));
    if (item.level !== undefined && item.level !== null) {
      row.appendChild(createLevel(item.level));
    }
    list.appendChild(row);
  });
  if (list.children.length === 0) return null;
  card.appendChild(list);
  return card;
}

function renderSkills(groups) {
  if (!Array.isArray(groups)) {
    showSectionError('habilitats', JSON_FILES.skills);
    return;
  }
  const container = document.getElementById('habilitats-content');
  container.replaceChildren();
  groups.forEach((group) => {
    if (!group || !group.category) return;
    const card = createSkillGroup(group);
    if (card) container.appendChild(card);
  });
  setSectionVisibility('habilitats', container.children.length > 0);
}

function createHobbyItem(hobby) {
  const item = createTextElement('li', '', 'hobby-item');
  item.appendChild(createTextElement('h3', hobby.name));
  if (hobby.description) item.appendChild(createTextElement('p', hobby.description));
  return item;
}

function renderHobbies(hobbies) {
  if (!Array.isArray(hobbies)) {
    showSectionError('aficions', JSON_FILES.hobbies);
    return;
  }
  const container = document.getElementById('aficions-content');
  const list = createTextElement('ul', '', 'hobby-grid');
  hobbies.filter((hobby) => hobby && hobby.name).forEach((hobby) => {
    list.appendChild(createHobbyItem(hobby));
  });
  container.replaceChildren(list);
  setSectionVisibility('aficions', list.children.length > 0);
}

function isValidProject(project) {
  return Boolean(project && project.title && project.category && project.summary && Array.isArray(project.technologies));
}

function createProjectDetails(project) {
  const details = document.createElement('details');
  details.appendChild(createTextElement('summary', 'Més informació'));
  if (project.description) details.appendChild(createTextElement('p', project.description));
  const team = asArray(project.team);
  if (team.length > 0) {
    details.appendChild(createTextElement('p', `Projecte en parella amb ${team.join(', ')}.`));
  }
  if (project.role) {
    details.appendChild(createTextElement('p', 'La meva participació', 'details-label'));
    details.appendChild(createTextElement('p', project.role));
  }
  return details.children.length > 1 ? details : null;
}

function createProjectTags(project) {
  const list = createTextElement('ul', '', 'tag-list');
  project.technologies.forEach((technology) => {
    list.appendChild(createTextElement('li', technology, 'tag'));
  });
  return list;
}

function createProjectActions(project) {
  const actions = createTextElement('div', '', 'project-actions');
  asArray(project.links).forEach((link) => {
    if (link && link.label && link.url) actions.appendChild(createLink(link.label, link.url));
  });
  return actions;
}

function createProjectCard(project) {
  const card = createTextElement('article', '', 'project-card');
  const alt = project.imageAlt || `Captura del projecte ${project.title}`;
  card.appendChild(createImage(project.image, alt));
  const body = createTextElement('div', '', 'project-body');
  const meta = createTextElement('p', '', 'project-meta');
  if (project.year) meta.appendChild(createTextElement('span', String(project.year)));
  meta.appendChild(createTextElement('span', project.category));
  body.appendChild(meta);
  body.appendChild(createTextElement('h3', project.title));
  body.appendChild(createTextElement('p', project.summary));
  body.appendChild(createProjectTags(project));
  const actions = createProjectActions(project);
  if (actions.children.length > 0) body.appendChild(actions);
  const details = createProjectDetails(project);
  if (details) body.appendChild(details);
  card.appendChild(body);
  return card;
}

function renderProjects(projects) {
  if (!Array.isArray(projects)) {
    showSectionError('projectes', JSON_FILES.projects);
    return;
  }
  state.projects = projects.filter(isValidProject);
  if (state.projects.length === 0) {
    setSectionVisibility('projectes', false);
    return;
  }
  setSectionVisibility('projectes', true);
  setupFilters();
}

//treu accents perquè "formacio" trobi "Formació"
function normalizeText(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

//desa l'ordre del json i treu repetits
function uniqueValues(values) {
  return values.filter((value, index) => values.indexOf(value) === index);
}

function createFilterButton(label, value) {
  const button = createTextElement('button', label, 'filter-button');
  button.type = 'button';
  button.dataset.value = String(value);
  button.setAttribute('aria-pressed', 'false');
  return button;
}

function updatePressed(buttons, active) {
  buttons.forEach((button) => {
    const pressed = Array.isArray(active)
      ? active.includes(button.dataset.value)
      : active === button.dataset.value;
    button.setAttribute('aria-pressed', String(pressed));
  });
}

//categories i tecnologies surten del json, res escrit a mà
function createFilterButtons() {
  const categories = [];
  const technologies = [];
  state.projects.forEach((project) => {
    if (!categories.includes(project.category)) categories.push(project.category);
    project.technologies.forEach((technology) => technologies.push(technology));
  });
  return {
    categories: [createFilterButton('Tots', '')].concat(
      categories.map((category) => createFilterButton(category, category))
    ),
    technologies: uniqueValues(technologies).map((technology) => createFilterButton(technology, technology))
  };
}

function connectCategoryButtons(buttons) {
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      state.category = button.dataset.value;
      updatePressed(buttons, state.category);
      renderProjectList();
    });
  });
}

//tecnologies: sumen i s'han de complir totes
function connectTechnologyButtons(buttons) {
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.value;
      if (state.technologies.includes(value)) {
        state.technologies = state.technologies.filter((item) => item !== value);
      } else {
        state.technologies.push(value);
      }
      updatePressed(buttons, state.technologies);
      renderProjectList();
    });
  });
}

function connectSearchAndClear(buttons) {
  const search = document.getElementById('project-search');
  const clear = document.getElementById('clear-filters');
  search.addEventListener('input', () => {
    state.query = normalizeText(search.value);
    renderProjectList();
  });
  clear.addEventListener('click', () => {
    state.category = '';
    state.technologies = [];
    state.query = '';
    search.value = '';
    updatePressed(buttons.categories, state.category);
    updatePressed(buttons.technologies, state.technologies);
    renderProjectList();
  });
}

function setupFilters() {
  const categoryBox = document.getElementById('category-filters');
  const technologyBox = document.getElementById('technology-filters');
  const buttons = createFilterButtons();
  categoryBox.replaceChildren();
  technologyBox.replaceChildren();
  buttons.categories.forEach((button) => categoryBox.appendChild(button));
  buttons.technologies.forEach((button) => technologyBox.appendChild(button));
  updatePressed(buttons.categories, state.category);
  updatePressed(buttons.technologies, state.technologies);
  connectCategoryButtons(buttons.categories);
  connectTechnologyButtons(buttons.technologies);
  connectSearchAndClear(buttons);
  renderProjectList();
}

//les tres condicions han de complir-se a la vegada
function projectMatchesFilters(project) {
  const byCategory = state.category === '' || project.category === state.category;
  const byTechnology = state.technologies.every((technology) => project.technologies.includes(technology));
  const searchable = `${project.title} ${project.summary} ${project.category} ${project.technologies.join(' ')}`;
  const bySearch = state.query === '' || normalizeText(searchable).includes(state.query);
  return byCategory && byTechnology && bySearch;
}

function renderProjectList() {
  const visibleProjects = state.projects.filter(projectMatchesFilters);
  const grid = document.getElementById('projects-grid');
  const emptyMessage = document.getElementById('projects-empty');
  const count = document.getElementById('project-count');
  count.textContent = `Mostrant ${visibleProjects.length} de ${state.projects.length} projectes`;
  grid.replaceChildren();
  visibleProjects.forEach((project) => grid.appendChild(createProjectCard(project)));
  grid.hidden = visibleProjects.length === 0;
  emptyMessage.hidden = visibleProjects.length !== 0;
}

function createEducationItem(item, withUrl) {
  const element = createTextElement('li', '', 'education-item');
  element.appendChild(createTextElement('h4', item.title));
  const organization = [item.institution, item.issuer].filter(Boolean).join(' · ');
  if (organization) element.appendChild(createTextElement('p', organization));
  const dates = [item.period, item.date].filter(Boolean).join(' · ');
  if (dates) element.appendChild(createTextElement('p', dates, 'item-meta'));
  if (item.description) element.appendChild(createTextElement('p', item.description));
  if (withUrl && item.url) element.appendChild(createLink('Enllaç al certificat', item.url));
  return element;
}

function createEducationList(items, title, withUrl) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const wrapper = createTextElement('div');
  wrapper.appendChild(createTextElement('h3', title));
  const list = createTextElement('ul', '', 'education-list');
  items.filter((item) => item && item.title).forEach((item) => {
    list.appendChild(createEducationItem(item, withUrl));
  });
  if (list.children.length === 0) return null;
  wrapper.appendChild(list);
  return wrapper;
}

function renderEducation(data) {
  if (!data) {
    showSectionError('formacio', JSON_FILES.education);
    return;
  }
  const container = document.getElementById('formacio-content');
  const education = createEducationList(data.education, 'Formació', false);
  const certificates = createEducationList(data.certificates, 'Certificats', true);
  container.replaceChildren();
  if (education) container.appendChild(education);
  if (certificates) container.appendChild(certificates);
  setSectionVisibility('formacio', container.children.length > 0);
}

//file:// bloqueja fetch: avisa i no carreguem res
function showFileNotice() {
  const notice = document.getElementById('file-notice');
  notice.hidden = false;
}

//cada json per separat; si un petà, els altres segueixen
async function start() {
  if (window.location.protocol === 'file:') {
    showFileNotice();
    return;
  }
  const loaded = await Promise.all([
    loadJson(JSON_FILES.profile),
    loadJson(JSON_FILES.skills),
    loadJson(JSON_FILES.hobbies),
    loadJson(JSON_FILES.projects),
    loadJson(JSON_FILES.education)
  ]);
  renderProfile(loaded[0]);
  renderSkills(loaded[1]);
  renderHobbies(loaded[2]);
  renderProjects(loaded[3]);
  renderEducation(loaded[4]);
}

start();
