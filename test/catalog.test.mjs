import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../api.mjs';
import { loadProjects, publicProjects } from '../data/github.mjs';

const projects = await loadProjects();
const request = (path = '') => catalog(new URL('/api/v1/projects' + path, 'https://test.invalid'), projects);

test('list and detail share the public catalog contract', () => {
  const { status, body } = request('.json');
  assert.equal(status, 200);
  assert.equal(body.projects.length, new Set(body.projects.map(project => project.id)).size);
  assert.ok(body.projects.every(project => project.repository.startsWith('https://github.com/mbenchimol28/')));
  for (const project of body.projects) assert.deepEqual(request('/' + project.id + '.json').body.project, project);
  assert.equal(request('/inexistente.json').status, 404);
});

test('filters are accent-insensitive and validated', () => {
  assert.equal(request('.json?q=reclamacoes').body.projects[0].id, 'reclamacoes-consumidor-gov');
  assert.equal(request('.json?category=Software').body.projects.length, 3);
  assert.equal(request('.json?category=errada').status, 400);
  assert.deepEqual(request('.json?q=abcabcabc').body.projects, []);
});

test('adds new public repositories and excludes private and foreign repositories', () => {
  const repo = { name: 'novo.projeto_2', description: 'Descrição do GitHub', language: 'R', visibility: 'public', owner: { login: 'mbenchimol28' } };
  const [project, ...excluded] = publicProjects([repo, { ...repo, name: 'privado', visibility: 'private' },
    { ...repo, name: 'outra-conta', owner: { login: 'outro' } }]);
  assert.deepEqual(excluded, []);
  assert.equal(project.id, repo.name);
  assert.equal(project.description, repo.description);
  assert.equal(catalog(new URL('/api/v1/projects/novo.projeto_2.json', 'https://test.invalid'), [project]).status, 200);
});

test('fetches every page and rejects incomplete inventory builds', async () => {
  const calls = [];
  const repository = number => ({ name: 'repo-' + number, visibility: 'public', owner: { login: 'mbenchimol28' } });
  const items = await loadProjects({ live: true, request: async url => {
    calls.push(url.searchParams.get('page'));
    return Response.json(calls.length === 1 ? Array.from({ length: 100 }, (_, i) => repository(i)) : [repository(100)]);
  }});
  assert.deepEqual(calls, ['1', '2']);
  assert.equal(items.length, 101);
  await assert.rejects(loadProjects({ live: true, request: async () => new Response(null, { status: 403 }) }), /HTTP 403/);
});
