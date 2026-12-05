import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { cambiarFiltro } from '../store/postsSlice.js';

export default function Filtro() {
  const dispatch = useDispatch();
  const [texto, setTexto] = useState('');

  function buscar(e) {
    e.preventDefault();
    dispatch(cambiarFiltro(texto));
  }

  return (
    <form className="filtro" onSubmit={buscar}>
      <input placeholder="Filtro de nombre" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button type="submit">Buscar</button>
    </form>
  );
}
