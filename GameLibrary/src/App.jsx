import { useSelector } from 'react-redux';
import GameList from './components/GameList';
import AddGame from './components/AddGame';
import EditGame from './components/EditGame';
import { formatPrice } from './utils';

export default function App() {
  const games = useSelector((state) => state.games.items);
  const editingId = useSelector((state) => state.games.editingId);

  const totalValue = games.reduce((sum, game) => sum + Number(game.price), 0);
  const favorites = games.filter((game) => game.favorite).length;

  return (
    <div className="app">
      <header className="masthead">
        <div>
          <h1>Game Library</h1>
          <p className="tagline">Every game in its slot on the shelf.</p>
        </div>
        <dl className="stats">
          <div>
            <dt>Games</dt>
            <dd>{games.length}</dd>
          </div>
          <div>
            <dt>Collection value</dt>
            <dd>{formatPrice(totalValue)}</dd>
          </div>
          <div>
            <dt>Favorites</dt>
            <dd>{favorites}</dd>
          </div>
        </dl>
      </header>

      <div className="layout">
        <aside className="side">
          {editingId !== null ? <EditGame /> : <AddGame />}
        </aside>
        <main>
          <GameList />
        </main>
      </div>
    </div>
  );
}