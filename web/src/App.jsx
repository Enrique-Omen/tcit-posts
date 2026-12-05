import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cargarPosts } from './store/postsSlice.js';
import Filtro from './components/Filtro.jsx';
import Lista from './components/Lista.jsx';
import Formulario from './components/Formulario.jsx';

export default function App() {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.posts.error);

  useEffect(() => {
    dispatch(cargarPosts());
  }, [dispatch]);

  return (
    <main>
      <h1>Posts</h1>
      <Filtro />
      {error && <p className="error">{error}</p>}
      <Lista />
      <Formulario />
    </main>
  );
}
