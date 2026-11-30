import { readFile } from 'node:fs/promises';
import { projects as editorial } from './projects.mjs';

const owner = 'mbenchimol28';
const repoName = /^[A-Za-z0-9_.-]{1,100}$/;
const descriptions = new Map(editorial.map(project => [project.id, project]));

export function publicProjects(repositories) {
  const projects = new Map();
  for (const repo of repositories) {
    const id = repo.name;
    if (repo.visibility !== 'public' || repo.owner?.login !== owner ||
        typeof id !== 'string' || !repoName.test(id) || id === '.' || id === '..') continue;
    const entry = descriptions.get(id) || {
      name: id,
      category: repo.fork ? 'Acervos' : 'Outros projetos',
      description: repo.description?.trim() || 'Consulte o código e a documentação no GitHub.',
      stack: repo.language ? [repo.language] : []
    };
    projects.set(id, {
      ...entry, id, repository: 'https://github.com/' + owner + '/' + id,
      fork: repo.fork === true, archived: repo.archived === true
    });
  }
  return [
    ...editorial.map(({ id }) => projects.get(id)).filter(Boolean),
    ...[...projects.values()].filter(({ id }) => !descriptions.has(id))
      .sort((a, b) => a.id.localeCompare(b.id, 'pt-BR'))
  ];
}

export async function loadProjects({ live = false, token = process.env.GITHUB_TOKEN, request = fetch } = {}) {
  if (!live) {
    return publicProjects(JSON.parse(await readFile(new URL('./inventory.json', import.meta.url), 'utf8')));
  }
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const repos = [];
  for (let page = 1; page <= 100; page += 1) {
    const url = new URL('https://api.github.com/users/' + owner + '/repos');
    url.search = new URLSearchParams({ type: 'owner', per_page: 100, page });
    const response = await request(url, { headers, signal: AbortSignal.timeout(15000), redirect: 'error' });
    if (!response.ok) throw new Error('GitHub retornou HTTP ' + response.status + '.');
    const result = await response.json();
    if (!Array.isArray(result)) throw new Error('Formato inesperado do inventário do GitHub.');
    repos.push(...result);
    if (result.length < 100) {
      const projects = publicProjects(repos);
      if (!projects.length) throw new Error('O catálogo público retornou vazio.');
      return projects;
    }
  }
  throw new Error('A consulta atingiu o limite de páginas do catálogo.');
}
