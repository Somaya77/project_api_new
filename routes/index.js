import express from 'express';
import gamesRoutes from './games.routes.js';
import colorsRoutes from './colors.routes.js';

const router = express.Router();

router.use('/games', gamesRoutes);
router.use('/colors', colorsRoutes);

export default router;
