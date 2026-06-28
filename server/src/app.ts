import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config';
import { errorHandler } from './middleware';
import { logger } from './utils/logger';

// Import route modules
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/user/user.routes';
import plotRoutes from './modules/plot/plot.routes';
import bookingRoutes from './modules/booking/booking.routes';
import paymentRoutes from './modules/payment/payment.routes';
import pricingRoutes from './modules/pricing/pricing.routes';
import reviewRoutes from './modules/review/review.routes';
import notificationRoutes from './modules/notification/notification.routes';
import supportRoutes from './modules/support/support.routes';

const app = express();

// ─── Security Middleware ────────────────────────────────────────────────────────

app.use(helmet());
app.use(cors({
  origin: config.corsOrigins,
  credentials: true,
}));

// ─── Rate Limiting ──────────────────────────────────────────────────────────────

const generalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'RATE_LIMITED', message: 'Too many requests' } },
});

const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { code: 'RATE_LIMITED', message: 'Too many auth attempts' } },
});

app.use(generalLimiter);

// ─── Body Parsing ───────────────────────────────────────────────────────────────

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Request Logging ────────────────────────────────────────────────────────────

app.use((req, _res, next) => {
  logger.debug(`${req.method} ${req.url}`);
  next();
});

// ─── Health Check ───────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'parksafe-api',
    timestamp: new Date().toISOString(),
    version: '0.1.0',
  });
});

// ─── API Routes ─────────────────────────────────────────────────────────────────

const api = express.Router();

api.use('/auth', authLimiter, authRoutes);
api.use('/users', userRoutes);
api.use('/plots', plotRoutes);
api.use('/bookings', bookingRoutes);
api.use('/payments', paymentRoutes);
api.use('/pricing', pricingRoutes);
api.use('/reviews', reviewRoutes);
api.use('/notifications', notificationRoutes);
api.use('/support', supportRoutes);

app.use(config.apiPrefix, api);

// ─── 404 Handler ────────────────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});

// ─── Error Handler ──────────────────────────────────────────────────────────────

app.use(errorHandler);

export { app };
