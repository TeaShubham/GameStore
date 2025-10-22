import { useEffect, useState } from "react";
import { createGame, updateGame, getGameById, getGenres } from "../api.js";
import { useNavigate, useParams } from "react-router-dom";

function formatDateToInput(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toISOString().split("T")[0];
}

export default function GameForm({ editMode = false }) {
  const [genres, setGenres] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    genreId: "",
    price: "",
    releaseDate: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    async function loadData() {
      try {
        const genreData = await getGenres();
        setGenres(genreData);
        if (editMode && id) {
          const game = await getGameById(id);
          setFormData({
            name: game.name || "",
            genreId: game.genreId || "",
            price: game.price || "",
            releaseDate: formatDateToInput(game.releaseDate)
          });
        }
      } catch {
        setError("Failed to load data");
      }
    }
    loadData();
  }, [editMode, id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.genreId || !formData.price || !formData.releaseDate) {
      setError("All fields are required");
      return;
    }
    try {
      const payload = {
        name: formData.name,
        genreId: Number(formData.genreId),
        price: parseFloat(formData.price),
        releaseDate: formData.releaseDate
      };
      if (editMode) {
        await updateGame(id, payload);
      } else {
        await createGame(payload);
      }
      navigate("/games");
    } catch {
      setError("Failed to save game");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-gradient-to-br from-game-indigo-dark via-black to-black rounded-lg p-8 shadow-lg text-white">
      <h2 className="text-2xl font-bold mb-6 tracking-wide underline decoration-pink-500">
        {editMode ? "Edit Game" : "Add New Game"}
      </h2>
      {error && <p className="text-red-600 mb-6">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-game-pink font-semibold mb-2">Name</label>
          <input
            name="name"
            type="text"
            maxLength={50}
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block text-game-pink font-semibold mb-2">Genre</label>
          <select
            name="genreId"
            required
            value={formData.genreId}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="">Select a Genre</option>
            {genres.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-game-pink font-semibold mb-2">Price</label>
          <input
            name="price"
            type="number"
            min="1"
            max="100"
            step="0.01"
            required
            value={formData.price}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block text-game-pink font-semibold mb-2">Release Date</label>
          <input
            name="releaseDate"
            type="date"
            required
            value={formData.releaseDate}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-500 rounded-lg py-3 font-extrabold"
        >
          {editMode ? "Update Game" : "Create Game"}
        </button>
      </form>
    </div>
  );
}
