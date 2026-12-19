import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware.js';
import { idParams as params, moduleIdParams as parent, reorderBody, createFeatureSchema, updateFeatureSchema, featureStatusSchema } from '@project-tracker/shared';
import * as controller from './feature.controller.js';

const router = Router();

router.post('/modules/:moduleId/features', validate({ params: parent, body: createFeatureSchema }), controller.create);
router.get('/modules/:moduleId/features', validate({ params: parent }), controller.list);
router.patch('/modules/:moduleId/features/reorder', validate({ params: parent, body: reorderBody }), controller.reorder);
router.get('/features/:id', validate({ params }), controller.get);
router.put('/features/:id', validate({ params, body: updateFeatureSchema }), controller.update);
router.patch('/features/:id/status', validate({ params, body: featureStatusSchema }), controller.update);
router.delete('/features/:id', validate({ params }), controller.remove);

export default router;
