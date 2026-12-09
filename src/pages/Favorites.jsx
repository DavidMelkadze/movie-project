import "../css/Favorites.css";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  return (
    <div className="favorites-empty">
      <h2>No favorites yet!</h2>
      <p>Click the heart icon on a movie to add it to your favorites.</p>
    </div>
  );
}
