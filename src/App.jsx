import movies from "./data/movies";
import "./App.css";

function App() {
  return (
    <div className="App">
      <p className="movie-list-section-title">Movie List Section</p>
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        {movies.map((movie, index) => (
          <div key={index} className="movie-item">
            <img src={movie.image} alt={movie.title} />
            <div className="movie-info">
              <p className="movie-title">Title: {movie.title}</p>
              <p className="movie-detail">Year: {movie.year}</p>
              <p className="movie-detail">Runtime: {movie.runtime}</p>
              <div className="genres-container">
                <span className="genres-label">Genres:</span>
                {movie.genres.map((genre, genreIndex) => (
                  <button key={genreIndex} className="genre-button">{genre}</button>
                ))}
              </div>
              <p className="movie-detail">IMDB Ratings: {movie.imdbRating}</p>
              <p className="movie-detail">IMDB Votes: {movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
