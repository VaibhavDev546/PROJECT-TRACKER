import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { requireAuth } from './middlewares/auth.middleware.js';
import { errorHandler, notFound } from './middlewares/error.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';
import projectRoutes from './modules/projects/project.routes.js';
import moduleRoutes from './modules/modules/module.routes.js';
import featureRoutes from './modules/features/feature.routes.js';
import noteRoutes from './modules/notes/note.routes.js';
import historyRoutes from './modules/history/history.routes.js';
import dashboardRoutes from './modules/dashboard/dashboard.routes.js';

export const app = express();

app.disable('x-powered-by');
app.use(cors(env.CORS_ORIGIN ? { origin: env.CORS_ORIGIN.split(',') } : { origin: false }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => res.json({ success: true, message: 'API is running', data: {} }));
app.use('/api/auth', authRoutes);
app.use('/api', requireAuth, projectRoutes, moduleRoutes, featureRoutes, noteRoutes, historyRoutes, dashboardRoutes);

app.use(notFound);
app.use(errorHandler);
