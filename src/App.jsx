import "./App.css";
import movies from "./data/movies.jsx";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h2 className="section-title">Movie List Section</h2>
        <div className="movies-container">
          {movies.map((movie, index) => (
            <div key={index} className="movie-card-wrapper">
              <article className="movie-card">
                <img 
                  src={movie.image} 
                  alt={movie.title} 
                  className="movie-image"
                />
                <div className="movie-info">
                  <p className="movie-detail">
                    <strong>Title:</strong> {movie.title}
                  </p>
                  <p className="movie-detail">
                    <strong>Year:</strong> {movie.year}
                  </p>
                  <p className="movie-detail">
                    <strong>Runtime:</strong> {movie.runtime}
                  </p>
                  <div className="movie-detail movie-detail-genres">
                    <strong>Genres:</strong>
                    <div className="genres-container">
                      {movie.genres.map((genre, genreIndex) => (
                        <span key={genreIndex} className="genre-tag">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="movie-detail">
                    <strong>IMDB Ratings:</strong> {movie.imdbRating}
                  </p>
                  <p className="movie-detail">
                    <strong>IMDB Votes:</strong> {movie.imdbVotes}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
