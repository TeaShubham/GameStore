import { useEffect, useState } from "react";
import { getGameById } from "../api.js";
import { useParams, useNavigate } from "react-router-dom";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toISOString().split("T")[0];
}

export default function GameDetails() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchGame() {
      try {
        const data = await getGameById(id);
        setGame(data);
        setError("");
      } catch (err) {
        setError("Game not found");
      }
    }
    fetchGame();
  }, [id]);

  if (error) return <div className="text-red-600 text-center mt-10">{error}</div>;
  if (!game) return <div className="text-center mt-10 text-gray-300">Loading...</div>;

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-3xl bg-gradient-to-br from-purple-800 via-indigo-900 to-pink-900 p-10 rounded-2xl shadow-2xl text-white border border-pink-500/30">
        <h2 className="text-4xl font-bold mb-8 tracking-wide text-center text-game-pink font-orbitron">
          {game.name}
        </h2>

        <div className="space-y-4 text-lg">
          <p>
            <strong className="text-pink-400">Price:</strong> ${game.price.toFixed(2)}
          </p>
          <p>
            <strong className="text-pink-400">Release Date:</strong> {formatDate(game.releaseDate)}
          </p>
          <p>
            <strong className="text-pink-400">Genre ID:</strong> {game.genreId}
          </p>
        </div>

        <div className="flex justify-center gap-6 mt-10">
          <button
            onClick={() => navigate(`/games/${id}/edit`)}
            className="px-6 py-2 rounded bg-pink-600 hover:bg-pink-500 font-semibold transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => navigate("/games")}
            className="px-6 py-2 rounded bg-gray-700 hover:bg-gray-600 font-semibold transition-colors"
          >
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
}
