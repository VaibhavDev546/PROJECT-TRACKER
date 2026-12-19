import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './dashboard.controller.js';

const router = Router();
const query = z.object({ limit: z.coerce.number().int().min(1).max(50).default(5) });

router.get('/dashboard/overview', controller.overview);
router.get('/dashboard/recent-projects', validate({ query }), controller.recentProjects);
router.get('/dashboard/recent-activities', validate({ query }), controller.recentActivities);

export default router;
