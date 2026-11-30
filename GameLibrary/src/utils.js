export const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Switch', 'Mobile'];

export const EMPTY_GAME = { title: '', genre: '', platform: 'PC', price: '', image: '' };

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(Number(value) || 0);

// Turns a genre name into a stable colour hue, so each genre keeps its own colour.
export const hueFor = (text = '') =>
  [...text].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 360;

export const initialsOf = (title = '') =>
  title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

export function validateGame({ title, genre, platform, price }) {
  if (!title.trim()) return 'Give the game a title.';
  if (!genre.trim()) return 'Pick a genre.';
  if (!PLATFORMS.includes(platform)) return 'Choose a platform.';
  if (price === '' || Number.isNaN(Number(price)) || Number(price) < 0)
    return 'Price must be a positive number.';
  return null;
}