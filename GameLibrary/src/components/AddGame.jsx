import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addGame } from '../Redux/gamesSlice';
import GameFields from './GameFields';
import { EMPTY_GAME, validateGame } from '../utils';

export default function AddGame() {
  const dispatch = useDispatch();
  const [values, setValues] = useState(EMPTY_GAME);
  const [error, setError] = useState(null);
  const [lastAdded, setLastAdded] = useState(null);

  const handleChange = (field, value) =>
    setValues((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();

    const problem = validateGame(values);
    if (problem) {
      setError(problem);
      setLastAdded(null);
      return;
    }

    dispatch(addGame(values)); // send the new game to the store
    setLastAdded(values.title.trim());
    setValues(EMPTY_GAME);
    setError(null);
  };

  return (
    <form className="panel-form" onSubmit={handleSubmit} noValidate>
      <h2>Add a game</h2>
      <p>Fill in the details and it will land on the shelf.</p>

      <GameFields values={values} onChange={handleChange} />

      {error && <p className="error" role="alert">{error}</p>}
      {lastAdded && !error && (
        <p className="success" role="status">Added “{lastAdded}” to your shelf.</p>
      )}

      <button type="submit" className="btn-primary">Add to shelf</button>
    </form>
  );
}