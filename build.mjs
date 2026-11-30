import { mkdir, writeFile, cp, readFile, rm, realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { catalog, categoriesFor } from './api.mjs';
import { loadProjects } from './data/github.mjs';

const dist = new URL('./dist/', import.meta.url);
const projects = await loadProjects({ live: process.argv.includes('--github') });
const categories = categoriesFor(projects);
const save = async (path, data) => {
  const dest = new URL(path, dist);
  await mkdir(new URL('./', dest), { recursive: true });
  await writeFile(dest, data);
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const localProject = ({ id }) => './projetos/' + id + '/index.html';
const embedded = new Set(['foco-video-sql', 'pulso-musical-nosql', 'dashboard-financeiro-powerbi', 'reclamacoes-consumidor-gov']);
const projectLinks = project => (
  (project.demo ? `<a class="action" href="${escape(project.demo)}" aria-label="${escape(project.action + ' — ' + project.name)}">${escape(project.action)} <span aria-hidden="true">↗</span></a>` : '') +
  `<a class="text-link" href="${escape(project.repository)}" aria-label="Repositório no GitHub — ${escape(project.name)}">GitHub <span aria-hidden="true">↗</span></a>`
);
const preview = (project, hero = false, base = './') => project.image
  ? `<img src="${base}media/${escape(project.image)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="900" height="${['video.webp', 'music.webp'].includes(project.image) ? 592 : 540}" alt="${hero ? '' : escape(project.alt)}">`
  : '';
const byId = new Map(projects.map(project => [project.id, project]));
const featured = ['foco-video-sql', 'pulso-musical-nosql'].map(id => byId.get(id)).filter(Boolean);
if (!featured.length) featured.push(...projects.filter(project => project.demo && project.image).slice(0, 2));
const feature = project => `
  <a href="${localProject(project)}" class="showcase" aria-label="Ver projeto ${escape(project.name)}">
    <div class="showcase-image">${preview(project, true)}</div>
    <div class="showcase-label"><span><strong>${escape(project.name)}</strong><small>${escape(project.stack.slice(0, 2).join(' · '))}</small></span><span aria-hidden="true">↗</span></div>
  </a>`;
const projectRow = project => `
  <article id="${project.id}" class="project${project.image ? ' has-preview' : ''}" data-project="${project.id}" data-category="${escape(project.category)}">
    ${project.image ? `<div class="project-image">${preview(project)}</div>` : ''}
    <div class="project-text">
      <p class="type">${escape(project.category)}${project.fork ? ' · Fork' : ''}${project.archived ? ' · Arquivado' : ''}</p>
      <h3><a href="${localProject(project)}">${escape(project.name)}</a></h3>
      <p class="description">${escape(project.description)}</p>
      ${project.metric ? `<p class="project-metric"><strong>${escape(project.metric[0])}</strong> ${escape(project.metric[1])}</p>` : ''}
      ${project.stack.length ? `<ul class="stack" aria-label="Tecnologias">${project.stack.map(tech => `<li>${escape(tech)}</li>`).join('')}</ul>` : ''}
      <div class="project-links"><a class="action" href="${localProject(project)}" aria-label="Ver projeto ${escape(project.name)}">Ver projeto <span aria-hidden="true">→</span></a></div>
    </div>
  </article>`;

const detailPage = project => {
  const name = escape(project.name);
  const base = '../../';
  const canonical = 'https://mbenchimol28.github.io/projetos/' + project.id + '/';
  const image = project.id === 'reclamacoes-consumidor-gov' ? 'consumidor-capa.png' : project.image;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} · Michel Benchimol</title>
<meta name="description" content="${escape(project.description)}">
<meta property="og:title" content="${name} · Michel Benchimol">
<meta property="og:description" content="${escape(project.description)}">
<meta property="og:url" content="${canonical}">
${image ? `<meta property="og:image" content="https://mbenchimol28.github.io/media/${escape(image)}">` : ''}
<link rel="canonical" href="${canonical}">
<link rel="stylesheet" href="${base}styles.css">
</head>
<body class="case">
<a class="skip" href="#principal">Pular para o conteúdo</a>
<header class="case-head"><nav class="wrap" aria-label="Portfólio"><a href="${base}index.html#projetos">← Todos os projetos</a><a href="${base}index.html#sobre">Michel Benchimol</a></nav></header>
<main class="wrap case-body" id="principal" tabindex="-1">
  <div class="case-intro">
    <div><p class="type">${escape(project.category)}${project.fork ? ' · Fork' : ''}${project.archived ? ' · Arquivado' : ''}</p>
    <h1>${name}</h1><p class="description">${escape(project.description)}</p>
    ${project.metric ? `<p class="project-metric"><strong>${escape(project.metric[0])}</strong> ${escape(project.metric[1])}</p>` : ''}
    ${project.stack.length ? `<ul class="stack" aria-label="Tecnologias">${project.stack.map(tech => `<li>${escape(tech)}</li>`).join('')}</ul>` : ''}
    <div class="project-links">${projectLinks(project)}</div></div>
    ${project.image ? `<figure class="case-preview">${preview(project, false, base)}</figure>` : ''}
  </div>
  ${project.highlights?.length ? `<section class="case-facts" aria-labelledby="facts-title"><h2 id="facts-title">O que o projeto entrega</h2><ul>${project.highlights.map(item => `<li>${escape(item)}</li>`).join('')}</ul></section>` : ''}
  ${(project.resources || []).map(([label, href]) => `<a class="resource action" href="${escape(href)}">${escape(label)} <span aria-hidden="true">↗</span></a>`).join('')}
  ${embedded.has(project.id) ? `<section class="case-demo" aria-labelledby="demo-title">
    <h2 id="demo-title">Demonstração pública</h2>
    <a class="action" href="${escape(project.demo)}">Abrir demonstração em tela inteira <span aria-hidden="true">↗</span></a>
    <iframe src="${escape(project.demo)}" title="Demonstração de ${name}" loading="lazy"></iframe>
  </section>` : ''}
</main>
</body>
</html>\n`;
};

const root = await realpath(dirname(fileURLToPath(import.meta.url)));
const existing = await realpath(dist).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});
if (existing) {
  if (existing !== join(root, 'dist')) throw new Error('A pasta de saída precisa ficar dentro deste projeto.');
  await rm(dist, { recursive: true });
}
await mkdir(dist, { recursive: true });
await cp(new URL('./site/', import.meta.url), dist, { recursive: true });
const paths = ['/api/v1/projects.json', ...projects.map(project => '/api/v1/projects/' + project.id + '.json')];
await Promise.all(paths.map(path => save(path.slice(1), JSON.stringify(catalog(new URL(path, 'https://portfolio.invalid'), projects).body) + '\n')));
const html = (await readFile(new URL('./templates/index.html', import.meta.url), 'utf8'))
  .replace('<!-- featured -->', featured.map(feature).join(''))
  .replace('<!-- categories -->', categories.map(name => `<option>${escape(name)}</option>`).join(''))
  .replace('<!-- projects -->', projects.map(projectRow).join(''))
  .replaceAll('<!-- count -->', new Intl.NumberFormat('pt-BR').format(projects.length));
if (!projects.length || html.includes('<!-- projects -->') ||
    [...html.matchAll(/<article [^>]*data-project=/g)].length !== projects.length) {
  throw new Error('A página gerada precisa conter todo o catálogo.');
}
await Promise.all(projects.map(project => save('projetos/' + project.id + '/index.html', detailPage(project))));
await save('index.html', html);
await save('.nojekyll', '');
