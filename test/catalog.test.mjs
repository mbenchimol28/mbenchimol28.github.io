import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../api.mjs';

const request = (path = '') => catalog(new URL('/api/v1/projects' + path, 'https://test.invalid'));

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
  assert.equal(request('.json?category=Software').body.projects.length, 2);
  assert.equal(request('.json?category=errada').status, 400);
  assert.deepEqual(request('.json?q=abcabcabc').body.projects, []);
});
