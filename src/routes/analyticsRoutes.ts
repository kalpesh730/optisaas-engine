import { Router } from 'express';
import { getLayoutStrategy } from '../controllers/analyticsController';

const router = Router();

// Route: GET /api/layout-strategy/:userId
router.get('/layout-strategy/:userId', getLayoutStrategy);

export default router;
