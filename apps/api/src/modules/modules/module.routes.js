import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware.js';
import { idParams as params, projectIdParams as parent, reorderBody, createModuleSchema, updateModuleSchema, moduleStatusSchema } from '@project-tracker/shared';
import * as controller from './module.controller.js';

const router = Router();

router.post('/projects/:projectId/modules', validate({ params: parent, body: createModuleSchema }), controller.create);
router.get('/projects/:projectId/modules', validate({ params: parent }), controller.list);
router.patch('/projects/:projectId/modules/reorder', validate({ params: parent, body: reorderBody }), controller.reorder);
router.get('/modules/:id', validate({ params }), controller.get);
router.put('/modules/:id', validate({ params, body: updateModuleSchema }), controller.update);
router.patch('/modules/:id/status', validate({ params, body: moduleStatusSchema }), controller.update);
router.delete('/modules/:id', validate({ params }), controller.remove);

export default router;
