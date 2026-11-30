import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import GameCard from './GameCard';

const SORTS = {
  added: { label: 'Newest first', compare: null },
  title: { label: 'Title A–Z', compare: (a, b) => a.title.localeCompare(b.title) },
  priceAsc: { label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  priceDesc: { label: 'Price: high to low', compare: (a, b) => b.price - a.price },
};

export default function GameList() {
  // useSelector: read the games and the currently edited id from the store.
  const games = useSelector((state) => state.games.items);
  const editingId = useSelector((state) => state.games.editingId);

  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [sortKey, setSortKey] = useState('added');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [pickId, setPickId] = useState(null);

  const genres = useMemo(
    () => ['All', ...new Set(games.map((game) => game.genre))],
    [games]
  );
  // If the selected genre was just deleted, fall back to "All".
  const activeGenre = genres.includes(genre) ? genre : 'All';

  // Filter and sort the list. Array.map() renders it below.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = games.filter(
      (game) =>
        (activeGenre === 'All' || game.genre === activeGenre) &&
        (!favoritesOnly || game.favorite) &&
        (!q ||
          game.title.toLowerCase().includes(q) ||
          game.platform.toLowerCase().includes(q))
    );
    const { compare } = SORTS[sortKey];
    return compare ? [...filtered].sort(compare) : [...filtered].reverse();
  }, [games, query, activeGenre, sortKey, favoritesOnly]);

  const pick = games.find((game) => game.id === pickId);

  const rollPick = () => {
    if (!visible.length) return;
    const random = visible[Math.floor(Math.random() * visible.length)];
    setPickId(random.id);
  };

  const resetFilters = () => {
    setQuery('');
    setGenre('All');
    setFavoritesOnly(false);
  };

  return (
    <section>
      <div className="toolbar">
        <div className="toolbar-row">
          <input
            className="search"
            type="search"
            placeholder="Search by title or platform…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search games"
          />
          <select
            className="select"
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            aria-label="Sort games"
          >
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="toolbar-row" role="group" aria-label="Filter by genre">
          {genres.map((g) => (
            <button
              key={g}
              className="chip"
              aria-pressed={activeGenre === g}
              onClick={() => setGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="toolbar-row">
          <button
            className="chip"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((value) => !value)}
          >
            ★ Favorites only
          </button>
          <button className="btn-surprise" onClick={rollPick} disabled={!visible.length}>
            Surprise me
          </button>
          <p className="count">
            {visible.length} of {games.length} games
          </p>
        </div>
      </div>

      {pick && (
        <div className="pick-banner">
          <p>
            Tonight’s pick: <strong>{pick.title}</strong> on {pick.platform}
          </p>
          <div className="pick-actions">
            <button className="btn-ghost" onClick={rollPick}>Roll again</button>
            <button className="btn-ghost" onClick={() => setPickId(null)}>Dismiss</button>
          </div>
        </div>
      )}

      {games.length === 0 ? (
        <div className="empty">Your shelf is empty. Add your first game to get started.</div>
      ) : visible.length === 0 ? (
        <div className="empty">
          No games match these filters.{' '}
          <button className="link" onClick={resetFilters}>Clear filters</button>
        </div>
      ) : (
        <ul className="grid">
          {visible.map((game) => (
            <li key={game.id}>
              <GameCard game={game} isEditing={game.id === editingId} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}