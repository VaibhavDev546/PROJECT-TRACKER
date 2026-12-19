import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware.js';
import { projectIdParams, moduleIdParams, historyQuery as query } from '@project-tracker/shared';
import * as controller from './history.controller.js';

const router = Router();

router.get('/history', validate({ query }), controller.forUser);
router.get('/projects/:projectId/history', validate({ params: projectIdParams, query }), controller.forProject);
router.get('/modules/:moduleId/history', validate({ params: moduleIdParams, query }), controller.forModule);

export default router;
