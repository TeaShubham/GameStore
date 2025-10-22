import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import GameList from "./components/GameList.jsx";
import GameDetails from "./components/GameDetails.jsx";
import GameForm from "./components/GameForm.jsx";

export default function App() {
  return (
    <Router>
      {/* Full-width gradient background */}
      <div className="min-h-screen bg-gradient-to-br from-game-indigo-dark via-black to-black">
        {/* Centered content container */}
        <div className="max-w-6xl mx-auto p-6 rounded-lg shadow-xl">
          <header className="mb-8 flex items-center justify-between border-b border-game-purple pb-6">
            <h1 className="text-4xl font-extrabold text-game-pink font-orbitron tracking-wider select-none cursor-default">
              🎮 GameStore
            </h1>
            <nav>
              <Link
                to="/games"
                className="text-game-pink hover:text-white mr-6 uppercase font-semibold tracking-wide"
              >
                Games
              </Link>
              <Link
                to="/games/new"
                className="text-game-pink hover:text-white uppercase font-semibold tracking-wide"
              >
                Add Game
              </Link>
            </nav>
          </header>

          <Routes>
            <Route path="/games" element={<GameList />} />
            <Route path="/games/new" element={<GameForm />} />
            <Route path="/games/:id" element={<GameDetails />} />
            <Route path="/games/:id/edit" element={<GameForm editMode={true} />} />
            <Route path="*" element={<div>Page Not Found</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
