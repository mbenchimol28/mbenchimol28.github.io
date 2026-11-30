import { projects } from './data/projects.mjs';

export const categories = [...new Set(projects.map(({ category }) => category))];
export const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function matches(project, category, query) {
  return (!category || project.category === category) &&
    (!query || normalize([project.name, project.description, ...project.stack].join(' ')).includes(normalize(query)));
}

export function catalog(url) {
  const id = url.pathname.match(/^\/api\/v1\/projects\/([a-z0-9-]+)\.json$/)?.[1];
  if (id) {
    const project = projects.find(project => project.id === id);
    return project ? { status: 200, body: { project } } : problem(404, 'not_found', 'Projeto indisponível.');
  }
  if (url.pathname !== '/api/v1/projects.json') return problem(404, 'not_found', 'Endpoint indisponível.');
  const category = url.searchParams.get('category') || '';
  const query = url.searchParams.get('q') || '';
  if ((category && !categories.includes(category)) || query.length > 100 ||
      [...url.searchParams.keys()].some(key => !['category', 'q'].includes(key))) {
    return problem(400, 'invalid_filter', 'Use uma categoria do catálogo e busque até 100 caracteres.');
  }
  return { status: 200, body: { categories, projects: projects.filter(project => matches(project, category, query)) } };
}

export function problem(status, code, message) {
  return { status, body: { error: { code, message } } };
}
