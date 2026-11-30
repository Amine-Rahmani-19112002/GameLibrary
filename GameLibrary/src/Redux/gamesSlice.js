import { createSlice, nanoid } from '@reduxjs/toolkit';

export const SEED_GAMES = [
  {
    id: '1',
    title: 'The Legend of Zelda: Tears of the Kingdom',
    genre: 'Adventure',
    platform: 'Switch',
    price: 59.9,
    image: '/images/zelda.png',
    favorite: true,
  },
  {
    id: '2',
    title: 'Hollow Knight',
    genre: 'Metroidvania',
    platform: 'PC',
    price: 14.99,
    image: '/images/hollow-knight.png',
    favorite: false,
  },
  {
    id: '3',
    title: 'Celeste',
    genre: 'Platformer',
    platform: 'PC',
    price: 19.99,
    image: '/images/celeste.png',
    favorite: false,
  },
  {
    id: '4',
    title: 'Elden Ring',
    genre: 'RPG',
    platform: 'PS5',
    price: 49.99,
    image: '/images/elden-ring.png',
    favorite: false,
  },
];

const gamesSlice = createSlice({
  name: 'games',
  initialState: {
    items: SEED_GAMES,
    editingId: null, // id of the game currently loaded in the edit form
  },
  reducers: {
    // addGame: add a new game. `prepare` builds the id and cleans the values.
    addGame: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, genre, platform, price, image }) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            genre: genre.trim(),
            platform,
            price: Number(price),
            image: image.trim(),
            favorite: false,
          },
        };
      },
    },

    // deleteGame: remove a game by its id.
    deleteGame(state, action) {
      state.items = state.items.filter((game) => game.id !== action.payload);
      if (state.editingId === action.payload) state.editingId = null;
    },

    // updateGame: modify an existing game (payload = full game with its id).
    updateGame(state, action) {
      const { id, ...changes } = action.payload;
      const game = state.items.find((g) => g.id === id);
      if (game) {
        Object.assign(game, {
          ...changes,
          title: changes.title.trim(),
          genre: changes.genre.trim(),
          price: Number(changes.price),
          image: changes.image.trim(),
        });
      }
      state.editingId = null;
    },

    // Bonus: open / close the edit form.
    startEdit(state, action) {
      state.editingId = action.payload;
    },
    cancelEdit(state) {
      state.editingId = null;
    },

    // Bonus: mark a game as a favourite.
    toggleFavorite(state, action) {
      const game = state.items.find((g) => g.id === action.payload);
      if (game) game.favorite = !game.favorite;
    },
  },
});

export const {
  addGame,
  deleteGame,
  updateGame,
  startEdit,
  cancelEdit,
  toggleFavorite,
} = gamesSlice.actions;

export default gamesSlice.reducer;