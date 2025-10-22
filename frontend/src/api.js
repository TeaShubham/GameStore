const API_BASE = "http://localhost:5018";

export async function getGames() {
  const res = await fetch(`${API_BASE}/games/`);
  if (!res.ok) throw new Error("Can't fetch games");
  return res.json();
}

export async function getGameById(id) {
  const res = await fetch(`${API_BASE}/games/${id}`);
  if (!res.ok) throw new Error("Can't fetch this game");
  return res.json();
}

export async function createGame(gameData) {
  const res = await fetch(`${API_BASE}/games/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(gameData),
  });
  if (!res.ok) throw new Error("Can't create game");
  return res.json();
}

export async function updateGame(id, gameData) {
  const res = await fetch(`${API_BASE}/games/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(gameData),
  });
  if (!res.ok) throw new Error("Can't update game");
}

export async function deleteGame(id) {
  const res = await fetch(`${API_BASE}/games/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Can't delete game");
}

export async function getGenres() {
  const res = await fetch(`${API_BASE}/genres/`);
  if (!res.ok) throw new Error("Can't fetch genres");
  return res.json();
}
