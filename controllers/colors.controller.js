import { fetchColorPalette } from '../services/colors.service.js';

export const getColors = async (req, res) => {
  const { theme } = req.query;

  try {
    const palette = await fetchColorPalette(theme || 'default');

    res.json({
      theme: theme || 'default',
      palette
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get color palette' });
  }
};
