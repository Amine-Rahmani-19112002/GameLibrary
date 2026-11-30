import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cancelEdit, updateGame } from '../Redux/gamesSlice';
import GameFields from './GameFields';
import { validateGame } from '../utils';

// The form is a child with key={game.id}, so its state is loaded fresh
// from the selected game each time Edit is clicked on a new card.
export default function EditGame() {
  const editingId = useSelector((state) => state.games.editingId);
  const game = useSelector((state) =>
    state.games.items.find((item) => item.id === editingId)
  );

  if (!game) return null;
  return <EditForm key={game.id} game={game} />;
}

function EditForm({ game }) {
  const dispatch = useDispatch();

  // Load the selected game's data into the form.
  const [values, setValues] = useState({
    title: game.title,
    genre: game.genre,
    platform: game.platform,
    price: String(game.price),
    image: game.image ?? '',
  });
  const [error, setError] = useState(null);

  const handleChange = (field, value) =>
    setValues((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();

    const problem = validateGame(values);
    if (problem) {
      setError(problem);
      return;
    }

    dispatch(updateGame({ id: game.id, ...values })); // update the store
  };

  return (
    <form className="panel-form panel-form--editing" onSubmit={handleSubmit} noValidate>
      <h2>Edit game</h2>
      <p>Changing “{game.title}”.</p>

      <GameFields values={values} onChange={handleChange} />

      {error && <p className="error" role="alert">{error}</p>}

      <div className="form-actions">
        <button type="button" className="btn-ghost" onClick={() => dispatch(cancelEdit())}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">Save changes</button>
      </div>
    </form>
  );
}