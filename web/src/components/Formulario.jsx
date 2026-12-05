import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { crearPost } from '../store/postsSlice.js';

export default function Formulario() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  async function enviar(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const resultado = await dispatch(crearPost({ name, description }));
    if (crearPost.fulfilled.match(resultado)) {
      setName('');
      setDescription('');
    }
  }

  return (
    <form onSubmit={enviar}>
      <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
      <input
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Crear</button>
    </form>
  );
}
