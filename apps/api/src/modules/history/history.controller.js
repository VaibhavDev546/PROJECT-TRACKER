import { sendPaginated } from '../../utils/apiResponse.js';
import * as service from './history.service.js';

export async function forUser(req, res) {
  const result = await service.forUser(req.user.id, req.validated.query);
  sendPaginated(res, 'History fetched successfully', result);
}

export async function forProject(req, res) {
  const { params, query } = req.validated;
  const result = await service.forProject(req.user.id, params.projectId, query);
  sendPaginated(res, 'Project history fetched successfully', result);
}

export async function forModule(req, res) {
  const { params, query } = req.validated;
  const result = await service.forModule(req.user.id, params.moduleId, query);
  sendPaginated(res, 'Module history fetched successfully', result);
}
