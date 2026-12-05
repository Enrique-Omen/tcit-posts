import { useDispatch, useSelector } from 'react-redux';
import { eliminarPost, postsFiltrados } from '../store/postsSlice.js';

export default function Lista() {
  const dispatch = useDispatch();
  const posts = useSelector(postsFiltrados);
  const cargando = useSelector((state) => state.posts.cargando);

  if (cargando) return <p>Cargando…</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post) => (
          <tr key={post.id}>
            <td>{post.name}</td>
            <td>{post.description}</td>
            <td>
              <button onClick={() => dispatch(eliminarPost(post.id))}>Eliminar</button>
            </td>
          </tr>
        ))}
        {posts.length === 0 && (
          <tr>
            <td colSpan="3">No hay posts</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
