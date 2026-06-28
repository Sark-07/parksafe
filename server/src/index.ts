import http from 'http';
import { app } from './app';
import { config } from './config';
import { logger } from './utils/logger';
import { prisma } from './config/database';
import { connectRedis, disconnectRedis } from './config/redis';
import { initSocket } from './socket';

async function main() {
  // Create HTTP server
  const server = http.createServer(app);

  // Initialize Socket.io
  initSocket(server);

  // Connect to Redis (non-blocking — app works without it)
  await connectRedis();

  // Verify database connection
  try {
    await prisma.$connect();
    logger.info('Database connected');
  } catch (err) {
    logger.error('Database connection failed:', err);
    process.exit(1);
  }

  // Start server
  server.listen(config.port, () => {
    logger.info(`
╔══════════════════════════════════════════════╗
║       🅿️  ParkSafe API Server               ║
║                                              ║
║  Environment : ${config.nodeEnv.padEnd(28)}║
║  Port        : ${String(config.port).padEnd(28)}║
║  API Prefix  : ${config.apiPrefix.padEnd(28)}║
║  Health      : http://localhost:${config.port}/health     ║
╚══════════════════════════════════════════════╝
    `);
  });

  // Graceful shutdown
  const shutdown = async (signal: string) => {
    logger.info(`${signal} received — shutting down gracefully`);
    server.close(async () => {
      await prisma.$disconnect();
      await disconnectRedis();
      logger.info('Server shut down');
      process.exit(0);
    });

    // Force exit after 10s
    setTimeout(() => {
      logger.error('Could not close connections in time — forcing exit');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});
