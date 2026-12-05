import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

async function pedir(url, opciones) {
  const res = await fetch(url, opciones);
  const datos = await res.json();
  if (!res.ok) throw new Error(datos.error || 'Error en la API');
  return datos;
}

export const cargarPosts = createAsyncThunk('posts/cargar', () => pedir('/api/posts'));

export const crearPost = createAsyncThunk('posts/crear', (post) =>
  pedir('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  }),
);

export const eliminarPost = createAsyncThunk('posts/eliminar', (id) =>
  pedir(`/api/posts/${id}`, { method: 'DELETE' }),
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: { lista: [], filtro: '', cargando: false, error: null },
  reducers: {
    cambiarFiltro(state, action) {
      state.filtro = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarPosts.pending, (state) => {
        state.cargando = true;
      })
      .addCase(cargarPosts.fulfilled, (state, action) => {
        state.cargando = false;
        state.lista = action.payload;
      })
      // Después de crear o eliminar se actualiza la lista local,
      // así la lista completa se pide una sola vez al cargar la vista.
      .addCase(crearPost.fulfilled, (state, action) => {
        state.lista.unshift(action.payload);
        state.error = null;
      })
      .addCase(eliminarPost.fulfilled, (state, action) => {
        state.lista = state.lista.filter((post) => post.id !== action.payload.id);
        state.error = null;
      })
      .addMatcher(
        (action) => action.type.startsWith('posts/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.cargando = false;
          state.error = action.error.message;
        },
      );
  },
});

export const { cambiarFiltro } = postsSlice.actions;

// El filtro por nombre es local: no llama a la API.
export const postsFiltrados = ({ posts }) => {
  const filtro = posts.filtro.trim().toLowerCase();
  return posts.lista.filter((post) => post.name.toLowerCase().includes(filtro));
};

export default postsSlice.reducer;
