CREATE TABLE IF NOT EXISTS posts (
  id serial primary key,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);
