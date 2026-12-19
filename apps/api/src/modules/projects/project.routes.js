import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware.js';
import { idParams as params, createProjectSchema, updateProjectSchema, listProjectsSchema, projectStatusSchema } from '@project-tracker/shared';
import * as controller from './project.controller.js';

const router = Router();

router.post('/projects', validate({ body: createProjectSchema }), controller.create);
router.get('/projects', validate({ query: listProjectsSchema }), controller.list);
router.get('/projects/:id', validate({ params }), controller.get);
router.put('/projects/:id', validate({ params, body: updateProjectSchema }), controller.update);
router.patch('/projects/:id/status', validate({ params, body: projectStatusSchema }), controller.update);
router.delete('/projects/:id', validate({ params }), controller.remove);

export default router;
