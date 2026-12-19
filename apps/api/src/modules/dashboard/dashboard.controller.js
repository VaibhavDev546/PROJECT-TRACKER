import { sendSuccess } from '../../utils/apiResponse.js';
import * as service from './dashboard.service.js';

export async function overview(req, res) {
  sendSuccess(res, 'Overview fetched successfully', await service.overview(req.user.id));
}

export async function recentProjects(req, res) {
  const data = await service.recentProjects(req.user.id, req.validated.query.limit);
  sendSuccess(res, 'Recent projects fetched successfully', data);
}

export async function recentActivities(req, res) {
  const data = await service.recentActivities(req.user.id, req.validated.query.limit);
  sendSuccess(res, 'Recent activities fetched successfully', data);
}
