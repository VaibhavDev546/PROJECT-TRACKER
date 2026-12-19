import { sendPaginated, sendSuccess } from '../../utils/apiResponse.js';
import * as service from './project.service.js';

export async function create(req, res) {
  const data = await service.create(req.user.id, req.validated.body);
  sendSuccess(res, 'Project created successfully', data, 201);
}

export async function list(req, res) {
  const result = await service.list(req.user.id, req.validated.query);
  sendPaginated(res, 'Projects fetched successfully', result);
}

export async function get(req, res) {
  const data = await service.get(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Project fetched successfully', data);
}

export async function update(req, res) {
  const data = await service.update(req.user.id, req.validated.params.id, req.validated.body);
  sendSuccess(res, 'Project updated successfully', data);
}

export async function remove(req, res) {
  await service.remove(req.user.id, req.validated.params.id);
  sendSuccess(res, 'Project deleted successfully');
}
