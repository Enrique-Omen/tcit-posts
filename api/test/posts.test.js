import { test, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { pool, migrate } from '../src/db.js';

const app = createApp();

before(migrate);
beforeEach(() => pool.query('TRUNCATE posts RESTART IDENTITY'));
after(() => pool.end());

test('POST crea un post y lo devuelve en camelCase', async () => {
  const res = await request(app).post('/api/posts').send({ name: 'Hola', description: 'Mundo' });
  assert.equal(res.status, 201);
  assert.deepEqual(Object.keys(res.body).sort(), ['createdAt', 'description', 'id', 'name']);
  assert.equal(res.body.name, 'Hola');
  assert.ok(!Number.isNaN(Date.parse(res.body.createdAt)));
});

test('POST rechaza un nombre vacío', async () => {
  const res = await request(app).post('/api/posts').send({ name: '  ', description: 'x' });
  assert.equal(res.status, 400);
});

test('GET lista los posts, el más nuevo primero', async () => {
  await request(app).post('/api/posts').send({ name: 'uno', description: '' });
  await request(app).post('/api/posts').send({ name: 'dos', description: '' });
  const res = await request(app).get('/api/posts');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.map((p) => p.name), ['dos', 'uno']);
});

test('DELETE devuelve el post eliminado y lo borra', async () => {
  const { body: created } = await request(app).post('/api/posts').send({ name: 'borrar', description: 'd' });
  const res = await request(app).delete(`/api/posts/${created.id}`);
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, created);
  assert.deepEqual((await request(app).get('/api/posts')).body, []);
});

test('DELETE responde 404 si el post no existe', async () => {
  assert.equal((await request(app).delete('/api/posts/999')).status, 404);
});

test('DELETE responde 400 si el id no es número', async () => {
  assert.equal((await request(app).delete('/api/posts/abc')).status, 400);
});
