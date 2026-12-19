// End-to-end test of every endpoint. Start the server first, then: npm test
// It registers a throwaway user and deletes the project it creates.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.API_URL ?? 'http://localhost:8000/api';
let token;

async function call(method, path, { body, status = 200, auth = token } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(auth && { Authorization: `Bearer ${auth}` }),
    },
    body: body && JSON.stringify(body),
  });
  const json = await res.json();
  assert.equal(res.status, status, `${method} ${path}: ${JSON.stringify(json)}`);
  assert.equal(json.success, status < 400);
  return json;
}

const register = async () => {
  const email = `test-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`;
  const password = 'password123';
  const { data } = await call('POST', '/auth/register', {
    body: { name: 'Test', email, password }, status: 201, auth: null,
  });
  return { email, password, token: data.token, user: data.user };
};

test('full API flow', async () => {
  const me = await register();
  assert.equal(me.user.password, undefined);
  await call('POST', '/auth/register', { body: { name: 'x', email: me.email, password: me.password }, status: 409 });
  await call('POST', '/auth/login', { body: { email: me.email, password: 'wrong-password' }, status: 401 });
  token = (await call('POST', '/auth/login', { body: { email: me.email, password: me.password } })).data.token;
  assert.equal((await call('GET', '/auth/me')).data.password, undefined);
  await call('GET', '/projects', { auth: null, status: 401 });

  // projects
  await call('POST', '/projects', { body: { name: '' }, status: 400 });
  await call('GET', '/projects/not-a-uuid', { status: 400 });
  const project = (await call('POST', '/projects', {
    body: { name: 'Tracker', description: 'Demo', technologies: ['Node.js'] }, status: 201,
  })).data;
  const p = `/projects/${project.id}`;
  assert.equal(project.progress, 0);
  assert.equal((await call('GET', '/projects?search=track&status=PLANNING&sortBy=targetDate')).pagination.total, 1);
  await call('PUT', p, { body: { description: 'Updated' } });
  await call('PATCH', `${p}/status`, { body: { status: 'IN_PROGRESS' } });

  // modules
  const makeModule = async (name) =>
    (await call('POST', `${p}/modules`, { body: { name, description: name }, status: 201 })).data;
  const a = await makeModule('A');
  const b = await makeModule('B');
  await call('PATCH', `${p}/modules/reorder`, { body: { ids: [b.id, a.id] } });
  await call('PATCH', `${p}/modules/reorder`, { body: { ids: [a.id] }, status: 400 });
  assert.equal((await call('GET', `${p}/modules`)).data[0].id, b.id);
  await call('PUT', `/modules/${a.id}`, { body: { name: 'A2' } });
  assert.ok((await call('PATCH', `/modules/${a.id}/status`, { body: { status: 'COMPLETED' } })).data.completedAt);
  assert.equal((await call('PATCH', `/modules/${a.id}/status`, { body: { status: 'IN_PROGRESS' } })).data.completedAt, null);

  // features and progress
  const makeFeature = async (moduleId, status) =>
    (await call('POST', `/modules/${moduleId}/features`, {
      body: { name: status, description: 'f', status }, status: 201,
    })).data;
  const f1 = await makeFeature(a.id, 'PENDING');
  const f2 = await makeFeature(a.id, 'BLOCKED');
  await makeFeature(b.id, 'COMPLETED');
  await call('PATCH', `/modules/${a.id}/features/reorder`, { body: { ids: [f2.id, f1.id] } });
  assert.equal((await call('GET', `/modules/${a.id}/features`)).data[0].id, f2.id);
  await call('PUT', `/features/${f1.id}`, { body: { priority: 'URGENT' } });
  assert.ok((await call('PATCH', `/features/${f1.id}/status`, { body: { status: 'COMPLETED' } })).data.completedAt);
  assert.equal((await call('GET', `/modules/${a.id}`)).data.progress, 50);
  assert.equal((await call('GET', p)).data.progress, 66.67);
  assert.equal((await call('GET', p)).data.status, 'IN_PROGRESS');
  assert.equal((await call('PATCH', `/features/${f1.id}/status`, { body: { status: 'PENDING' } })).data.completedAt, null);
  await call('GET', `/features/${f1.id}`);

  // notes
  const note = (await call('POST', `/modules/${a.id}/notes`, {
    body: { title: 'T', content: 'C', noteType: 'BUG' }, status: 201,
  })).data;
  await call('GET', `/modules/${a.id}/notes`);
  await call('GET', `/notes/${note.id}`);
  await call('PUT', `/notes/${note.id}`, { body: { content: 'C2' } });

  // history and dashboard
  assert.ok((await call('GET', `${p}/history?limit=2`)).pagination.total > 2);
  await call('GET', `/modules/${a.id}/history`);
  assert.equal((await call('GET', '/history?action=NOTE_CREATED')).pagination.total, 1);
  assert.equal((await call('GET', '/history?from=2999-01-01T00:00:00Z')).pagination.total, 0);
  assert.equal((await call('GET', '/dashboard/overview')).data.blockedFeatures, 1);
  await call('GET', '/dashboard/recent-projects');
  await call('GET', '/dashboard/recent-activities?limit=3');

  // ownership
  const other = await register();
  for (const path of [p, `/modules/${a.id}`, `/features/${f1.id}`, `/notes/${note.id}`, `${p}/history`]) {
    await call('GET', path, { auth: other.token, status: 404 });
  }

  // deletes and cascade
  await call('DELETE', `/notes/${note.id}`);
  await call('DELETE', `/features/${f2.id}`);
  await call('DELETE', `/modules/${b.id}`);
  await call('DELETE', p);
  await call('GET', `/modules/${a.id}`, { status: 404 });
  await call('GET', `/features/${f1.id}`, { status: 404 });
});
