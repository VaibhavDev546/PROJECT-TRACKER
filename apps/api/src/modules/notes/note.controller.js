import { sendSuccess } from '../../utils/apiResponse.js';
import * as service from './note.service.js';

export async function create(req, res) {
  const data = await service.create(req.user.id, req.validated.params.moduleId, req.validated.body);
  sendSuccess(res, 'Note created successfully', data, 201);
}

export async function list(req, res) {
  const data = await service.list(req.user.id, req.validated.params.moduleId);
  sendSuccess(res, 'Notes fetched successfully', data);
}

export async function get(req, res) {
  const data = await service.get(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Note fetched successfully', data);
}

export async function update(req, res) {
  const data = await service.update(req.user.id, req.validated.params.id, req.validated.body);
  sendSuccess(res, 'Note updated successfully', data);
}

export async function remove(req, res) {
  await service.remove(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Note deleted successfully');
}
