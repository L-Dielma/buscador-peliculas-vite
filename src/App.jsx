import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import MovieCard from './components/MovieCard'

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const buscarPeliculas = async (busqueda) => {
  if (!busqueda) return;

  setLoading(true);
  setError("");

  try {
    const respuesta = await fetch(
      `https://www.omdbapi.com/?s=${busqueda}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`
    );

    const data = await respuesta.json();

    if (data.Response === "False") {
      setError("No se encontraron resultados");
      setMovies([]);
    } else {
      const peliculasUnicas = data.Search.filter(
    (movie, index, self) =>
      index === self.findIndex(m => m.imdbID === movie.imdbID)
  );

  setMovies(peliculasUnicas);
}
  } catch (err) {
    setError("Ocurrió un error al buscar");
  }

  setLoading(false);
};
return (
  <div className="app-container">
    <h1>Buscador de Películas</h1>

    <SearchBar onSearch={buscarPeliculas} />

    {loading && <p>Cargando...</p>}
    {error && <p>{error}</p>}

    <div className="movies-grid">
      {movies.map(movie => (
        <MovieCard 
          key={`${movie.imdbID}-${movie.Year}`} 
          movie={movie} 
       />
      ))}
    </div>
  </div>
);
}

export default App;