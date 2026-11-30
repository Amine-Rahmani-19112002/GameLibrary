import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteGame, startEdit, toggleFavorite } from '../Redux/gamesSlice';
import { formatPrice, hueFor, initialsOf } from '../utils';

// Shows the cover image. If the file is missing, it falls back to a
// generated cover coloured by genre, so the shelf never shows a broken icon.
function Cover({ src, title, genre }) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div
        className="cover cover--fallback"
        style={{ '--hue': hueFor(genre) }}
        role="img"
        aria-label={`${title} cover`}
      >
        <span>{initialsOf(title)}</span>
      </div>
    );
  }

  return (
    <img
      className="cover"
      src={src}
      alt={`${title} cover`}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  );
}

export default function GameCard({ game, isEditing }) {
  const dispatch = useDispatch();
  const { id, title, genre, platform, price, image, favorite } = game;

  const handleDelete = () => {
    if (window.confirm(`Delete "${title}" from your library?`)) {
      dispatch(deleteGame(id)); // delete by id
    }
  };

  return (
    <article
      className={`card ${isEditing ? 'card--editing' : ''}`}
      style={{ '--hue': hueFor(genre) }}
    >
      <Cover key={image} src={image} title={title} genre={genre} />

      <div className="card-body">
        <div className="card-head">
          <h3>{title}</h3>
          <button
            className={`fav ${favorite ? 'fav--on' : ''}`}
            onClick={() => dispatch(toggleFavorite(id))}
            aria-pressed={favorite}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            title="Favorite"
          >
            ★
          </button>
        </div>

        <p className="meta">
          <span>{genre}</span>
          <span>{platform}</span>
        </p>

        <div className="card-foot">
          <strong className="price">{formatPrice(price)}</strong>
          <div className="actions">
            <button onClick={() => dispatch(startEdit(id))}>Edit</button>
            <button className="danger" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}