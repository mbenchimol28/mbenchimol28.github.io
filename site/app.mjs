import { matches } from './catalog-filter.mjs';

const form = document.querySelector('#filters');
const query = document.querySelector('#query');
const category = document.querySelector('#category');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const cards = new Map([...document.querySelectorAll('[data-project]')].map(el => [el.dataset.project, el]));
const number = new Intl.NumberFormat('pt-BR');

// A página continua navegável e pesquisável se o endpoint estiver indisponível.
let projects = [...cards].map(([id, card]) => ({
  id, category: card.dataset.category, name: card.querySelector('h3').textContent,
  description: card.querySelector('.description').textContent,
  stack: [...card.querySelectorAll('.stack li')].map(li => li.textContent)
}));

function render() {
  let count = 0;
  for (const project of projects) {
    const shown = matches(project, category.value, query.value.trim());
    cards.get(project.id).hidden = !shown;
    count += Number(shown);
  }
  results.textContent = number.format(count) + (count === 1 ? ' repositório' : ' repositórios');
  empty.hidden = count > 0;
}

function readUrl() {
  const params = new URL(location.href).searchParams;
  query.value = (params.get('q') || '').slice(0, query.maxLength);
  category.value = params.get('category') || '';
  if (category.selectedIndex < 0) category.value = '';
  render();
}

function update() {
  const url = new URL(location.href);
  for (const [name, value] of [['q', query.value.trim()], ['category', category.value]]) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  history.replaceState(null, '', url);
  render();
}

query.addEventListener('input', update);
category.addEventListener('change', update);
form.addEventListener('submit', event => {
  event.preventDefault();
  update();
});
document.querySelector('#clear-filters').addEventListener('click', () => {
  form.reset();
  update();
  query.focus();
});
window.addEventListener('popstate', readUrl);
readUrl();
form.hidden = false;

try {
  const response = await fetch('./api/v1/projects.json');
  if (response.ok) {
    const payload = await response.json();
    if (Array.isArray(payload.projects) && payload.projects.length === cards.size &&
        new Set(payload.projects.map(({ id }) => id)).size === cards.size &&
        payload.projects.every(({ id }) => cards.has(id))) {
      projects = payload.projects;
      render();
    }
  }
} catch {
  // A navegação já usa os dados publicados no HTML.
}
