import { describe, expect, it } from 'vitest';
import reducer, { cambiarFiltro, crearPost, eliminarPost, postsFiltrados } from './postsSlice.js';

const inicial = reducer(undefined, { type: 'inicio' });

describe('postsSlice', () => {
  it('agrega el post creado al inicio de la lista', () => {
    const post = { id: 1, name: 'Hola', description: 'Mundo' };
    const estado = reducer(inicial, crearPost.fulfilled(post, '', post));
    expect(estado.lista).toEqual([post]);
  });

  it('quita el post eliminado', () => {
    const post = { id: 1, name: 'Hola', description: '' };
    const conPost = { ...inicial, lista: [post] };
    const estado = reducer(conPost, eliminarPost.fulfilled(post, '', 1));
    expect(estado.lista).toEqual([]);
  });

  it('filtra por nombre sin importar mayúsculas', () => {
    const lista = [
      { id: 1, name: 'React', description: '' },
      { id: 2, name: 'Node', description: '' },
    ];
    const posts = reducer({ ...inicial, lista }, cambiarFiltro('rea'));
    expect(postsFiltrados({ posts }).map((p) => p.name)).toEqual(['React']);
  });
});
