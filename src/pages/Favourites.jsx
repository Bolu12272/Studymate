import { useStudy } from '../contexts/StudyContext';
import '../styles/Favourites.css';

function Favourites() {
  const { favourites, removeFavourite } = useStudy();

  return (
    <main className="favourites-page">
      <div className="favourites-header">
        <h1>My Favourite Books</h1>
        <p>Keep all your saved learning resources in one place.</p>
      </div>

      <div className="favourites-count">
        {favourites.length} Saved Books
      </div>

      {favourites.length === 0 ? (
        <div className="empty-favourites">
          <h2>No favourite books yet</h2>
          <p>
            Explore your subjects and save books you'd like to read later.
          </p>
        </div>
      ) : (
        <div className="favourites-grid">
          {favourites.map((book) => (
            <article className="book-card" key={book.key}>
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={`Cover of ${book.title}`}
                />
              ) : (
                <div className="book-placeholder">
                  No Cover Available
                </div>
              )}

              <div className="book-info">
                <h3>{book.title}</h3>
                <p>
                  {book.author_name?.join(', ') || 'Unknown Author'}
                </p>
                <button
                  type="button"
                  onClick={() => removeFavourite(book.key)}
                  aria-label={`Remove ${book.title} from favourites`}
                >
                  Remove from Favourites
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Favourites;
