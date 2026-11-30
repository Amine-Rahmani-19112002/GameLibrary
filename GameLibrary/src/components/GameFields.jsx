import { PLATFORMS } from '../utils';

// Suggestions only: the genre input still accepts any text.
const GENRE_SUGGESTIONS = [
  'Adventure', 'Action', 'RPG', 'Platformer', 'Metroidvania',
  'Strategy', 'Racing', 'Puzzle', 'Horror',
];

// Shared inputs for the Add and Edit forms.
export default function GameFields({ values, onChange }) {
  const set = (field) => (event) => onChange(field, event.target.value);

  return (
    <>
      <label className="field">
        <span>Title</span>
        <input value={values.title} onChange={set('title')} placeholder="e.g. Hades" />
      </label>

      <div className="field-row">
        <label className="field">
          <span>Genre</span>
          <input
            list="genre-options"
            value={values.genre}
            onChange={set('genre')}
            placeholder="e.g. RPG"
          />
          <datalist id="genre-options">
            {GENRE_SUGGESTIONS.map((genre) => (
              <option key={genre} value={genre} />
            ))}
          </datalist>
        </label>

        <label className="field">
          <span>Platform</span>
          <select value={values.platform} onChange={set('platform')}>
            {PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Price (€)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={values.price}
            onChange={set('price')}
            placeholder="0.00"
          />
        </label>

        <label className="field">
          <span>Cover image</span>
          <input
            value={values.image}
            onChange={set('image')}
            placeholder="/images/hades.jpg"
          />
        </label>
      </div>
    </>
  );
}