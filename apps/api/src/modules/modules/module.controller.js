import { sendSuccess } from '../../utils/apiResponse.js';
import * as service from './module.service.js';

export async function create(req, res) {
  const data = await service.create(req.user.id, req.validated.params.projectId, req.validated.body);
  sendSuccess(res, 'Module created successfully', data, 201);
}

export async function list(req, res) {
  const data = await service.list(req.user.id, req.validated.params.projectId);
  sendSuccess(res, 'Modules fetched successfully', data);
}

export async function get(req, res) {
  const data = await service.get(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Module fetched successfully', data);
}

export async function update(req, res) {
  const data = await service.update(req.user.id, req.validated.params.id, req.validated.body);
  sendSuccess(res, 'Module updated successfully', data);
}

export async function remove(req, res) {
  await service.remove(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Module deleted successfully');
}

export async function reorder(req, res) {
  const data = await service.reorder(req.user.id, req.validated.params.projectId, req.validated.body.ids);
  sendSuccess(res, 'Modules reordered successfully', data);
}
