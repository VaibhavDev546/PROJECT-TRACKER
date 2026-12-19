import { sendSuccess } from '../../utils/apiResponse.js';
import * as service from './auth.service.js';

export async function register(req, res) {
  sendSuccess(res, 'Registered successfully', await service.register(req.validated.body), 201);
}

export async function login(req, res) {
  sendSuccess(res, 'Logged in successfully', await service.login(req.validated.body));
}

export function me(req, res) {
  sendSuccess(res, 'Profile fetched successfully', req.user);
}
