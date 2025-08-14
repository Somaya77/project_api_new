import fetch from 'node-fetch';

export const fetchColorPalette = async (theme = 'default') => {
  const response = await fetch('http://colormind.io/api/', {
    method: 'POST',
    body: JSON.stringify({ model: theme }),
    headers: { 'Content-Type': 'application/json' }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch color palette');
  }

  const data = await response.json();
  return data.result; 
};
