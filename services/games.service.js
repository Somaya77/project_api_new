import fetch from 'node-fetch';

export const fetchGames = async () => {
  const response = await fetch('https://www.freetogame.com/api/games');
  const data = await response.json();
  return data.slice(0, 10); // top 10 games
};



export const fetchGameById = async (id) => {
  const response = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
  const data = await response.json();
  return data;
};
