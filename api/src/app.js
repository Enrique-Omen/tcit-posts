import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { pool } from './db.js';

const dist = new URL('../../web/dist', import.meta.url).pathname;

// The DB uses snake_case; the JSON API exposes camelCase.
const toJson = ({ id, name, description, created_at: createdAt }) => ({ id, name, description, createdAt });

const text = (value) => (typeof value === 'string' ? value.trim() : '');

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/api/posts', async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM posts ORDER BY id DESC');
    res.json(rows.map(toJson));
  });

  app.post('/api/posts', async (req, res) => {
    const name = text(req.body?.name);
    const description = text(req.body?.description);
    if (!name) return res.status(400).json({ error: 'name is required' });
    const { rows } = await pool.query(
      'INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING *',
      [name, description],
    );
    res.status(201).json(toJson(rows[0]));
  });

  app.delete('/api/posts/:id', async (req, res) => {
    if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: 'invalid id' });
    const { rows } = await pool.query('DELETE FROM posts WHERE id = $1 RETURNING *', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'post not found' });
    res.json(toJson(rows[0]));
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'not found' }));

  if (fs.existsSync(dist)) {
    app.use(express.static(dist));
    app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid JSON' });
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  });

  return app;
}
