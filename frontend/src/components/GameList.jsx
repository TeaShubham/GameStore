import { useState, useEffect } from "react";
import { getGames, deleteGame } from "../api.js";
import { Link, useNavigate } from "react-router-dom";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toISOString().split("T")[0];
}

export default function GameList() {
  const [games, setGames] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadGames();
  }, []);

  async function loadGames() {
    try {
      const data = await getGames();
      setGames(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this game?")) {
      try {
        await deleteGame(id);
        loadGames();
      } catch (err) {
        setError(err.message);
      }
    }
  }

  return (
    <div className="w-full">
      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      {games.length === 0 && !error && (
        <p className="text-gray-400 text-center">No games found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {games.map((game) => (
          <div
            key={game.id}
            className="relative group bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 rounded-xl p-6 shadow-lg text-white flex flex-col
              transition-all duration-300 ease-out
              hover:-translate-y-2 hover:shadow-pink-500/50 hover:ring-2 hover:ring-pink-400/50
              overflow-hidden"
          >
            {/* 🎮 Subtle background icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 transition-opacity duration-300">
              <span className="text-8xl text-pink-500/20 drop-shadow-lg">🎮</span>
            </div>

            <h3 className="text-2xl font-bold mb-3 tracking-wide underline decoration-pink-500 decoration-4 font-orbitron relative z-10">
              {game.name}
            </h3>
            <p className="mb-1 text-indigo-300 text-lg relative z-10">
              Genre: {game.genre}
            </p>
            <p className="mb-1 text-pink-400 font-mono text-xl relative z-10">
              ${game.price.toFixed(2)}
            </p>
            <p className="mb-6 text-indigo-400 text-sm relative z-10">
              Release Date: {formatDate(game.releaseDate)}
            </p>

            <div className="mt-auto flex gap-3 relative z-10">
              <Link
                to={`/games/${game.id}`}
                className="flex-1 text-center bg-pink-600 hover:bg-pink-500 rounded px-4 py-2 font-bold transition-colors"
              >
                View
              </Link>
              <button
                onClick={() => navigate(`/games/${game.id}/edit`)}
                className="flex-1 bg-indigo-700 hover:bg-indigo-600 px-4 py-2 rounded text-white font-semibold transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(game.id)}
                className="flex-1 bg-red-700 hover:bg-red-600 px-4 py-2 rounded text-white font-semibold transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
