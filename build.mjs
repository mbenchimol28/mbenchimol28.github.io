import { mkdir, writeFile, cp, readFile } from 'node:fs/promises';
import { catalog, categories } from './api.mjs';
import { projects } from './data/projects.mjs';

const dist = new URL('./dist/', import.meta.url);
const src = path => new URL('./site/' + path, import.meta.url);
const save = async (path, data) => {
  const dest = new URL(path, dist);
  await mkdir(new URL('./', dest), { recursive: true });
  await writeFile(dest, data);
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const projectLinks = project => (
  (project.demo ? `<a class="accent-link" href="${escape(project.demo)}" aria-label="${escape(project.action + ' — ' + project.name)}">${escape(project.action)} <span aria-hidden="true">↗</span></a>` : '') +
  `<a class="plain-link" href="${escape(project.repository)}" aria-label="Código no GitHub — ${escape(project.name)}">GitHub <span aria-hidden="true">↗</span></a>`
);
const featured = projects[0];
const projectRow = project => `
  <article id="${project.id}" class="project" data-project="${project.id}">
    <div class="project-text">
      <p class="type">${escape(project.category)}</p>
      <h3>${escape(project.name)}</h3>
      <p class="description">${escape(project.description)}</p>
      <ul class="stack" aria-label="Tecnologias">${project.stack.map(tech => `<li>${escape(tech)}</li>`).join('')}</ul>
      <div class="project-links">${projectLinks(project)}</div>
    </div>
    ${project.image ? `<figure><img src="./media/${project.image}" loading="lazy" decoding="async" width="900" height="540" alt="${escape(project.alt)}"></figure>` : ''}
  </article>`;

await mkdir(dist, { recursive: true });
await cp(new URL('./site/', import.meta.url), dist, { recursive: true });
await cp(new URL('./api.mjs', import.meta.url), new URL('./api.mjs', dist));
await cp(new URL('./data/', import.meta.url), new URL('./data/', dist), { recursive: true });
const paths = ['/api/v1/projects.json', ...projects.map(project => '/api/v1/projects/' + project.id + '.json')];
await Promise.all(paths.map(path => save(path.slice(1), JSON.stringify(catalog(new URL(path, 'https://portfolio.invalid')).body) + '\n')));
const html = (await readFile(src('index.html'), 'utf8'))
  .replace('<!-- feature-links -->', projectLinks(featured))
  .replace('<!-- categories -->', categories.map(name => `<option>${escape(name)}</option>`).join(''))
  .replace('<!-- projects -->', projects.map(projectRow).join(''))
  .replace('<!-- count -->', String(projects.length));
await save('index.html', html);
await save('.nojekyll', '');
