import { configureStore } from '@reduxjs/toolkit';
import gamesReducer from './gamesSlice';

// Bonus: the library is saved in localStorage so it survives a page refresh.
const STORAGE_KEY = 'game-library:items';

function loadSavedItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const savedItems = loadSavedItems();

export const store = configureStore({
  reducer: {
    games: gamesReducer,
  },
  preloadedState: savedItems
    ? { games: { items: savedItems, editingId: null } }
    : undefined,
});

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().games.items));
  } catch {
    // Storage full or blocked: the app keeps working in memory.
  }
});