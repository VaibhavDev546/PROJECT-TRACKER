import bcrypt from 'bcrypt';
import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateToken } from '../../utils/generateToken.js';

const toSession = ({ password, ...user }) => ({ user, token: generateToken(user.id) });

export async function register({ name, email, password }) {
  if (await prisma.user.findUnique({ where: { email } })) {
    throw new ApiError(409, 'Email is already registered');
  }
  const user = await prisma.user.create({
    data: { name, email, password: await bcrypt.hash(password, 12) },
  });
  return toSession(user);
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new ApiError(401, 'Invalid email or password');
  }
  return toSession(user);
}
