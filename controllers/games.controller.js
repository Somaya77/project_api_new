import { fetchGames, fetchGameById } from '../services/games.service.js';

export const getGames = async (req, res) => {
  try {
    const games = await fetchGames();
    res.json({ games });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch games' });
  }
};

export const getGameById = async (req, res) => {
  try {
    const { id } = req.params;
    const game = await fetchGameById(id);
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch game by id' });
  }
};
