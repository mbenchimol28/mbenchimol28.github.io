import { categories, matches } from './api.mjs';
import { projects } from './data/projects.mjs';

const form = document.querySelector('#filters');
const query = document.querySelector('#query');
const category = document.querySelector('#category');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const reset = document.querySelector('#clear-filters');
const cards = new Map([...document.querySelectorAll('[data-project]')].map(el => [el.dataset.project, el]));
const number = new Intl.NumberFormat('pt-BR');

function render() {
  const term = query.value.trim();
  const area = category.value;
  let count = 0;
  for (const project of projects) {
    const shown = matches(project, area, term);
    cards.get(project.id).hidden = !shown;
    count += Number(shown);
  }
  results.textContent = number.format(count) + (count === 1 ? ' projeto' : ' projetos');
  empty.hidden = count > 0;
}

function readUrl() {
  const params = new URL(location.href).searchParams;
  const area = params.get('category');
  query.value = (params.get('q') || '').slice(0, query.maxLength);
  category.value = categories.includes(area) ? area : '';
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
reset.addEventListener('click', () => {
  form.reset();
  update();
  query.focus();
});
window.addEventListener('popstate', readUrl);
readUrl();
form.hidden = false;
