import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware.js';
import { idParams as params, moduleIdParams as parent, createNoteSchema, updateNoteSchema } from '@project-tracker/shared';
import * as controller from './note.controller.js';

const router = Router();

router.post('/modules/:moduleId/notes', validate({ params: parent, body: createNoteSchema }), controller.create);
router.get('/modules/:moduleId/notes', validate({ params: parent }), controller.list);
router.get('/notes/:id', validate({ params }), controller.get);
router.put('/notes/:id', validate({ params, body: updateNoteSchema }), controller.update);
router.delete('/notes/:id', validate({ params }), controller.remove);

export default router;
