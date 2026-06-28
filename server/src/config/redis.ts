import Redis from 'ioredis';
import { config } from './index';
import { logger } from '../utils/logger';

let redis: Redis | null = null;
let redisAvailable = false;

export function getRedis(): Redis | null {
  return redisAvailable ? redis : null;
}

export async function connectRedis(): Promise<void> {
  try {
    redis = new Redis(config.redisUrl, {
      maxRetriesPerRequest: 1,
      retryStrategy(times) {
        if (times > 3) {
          logger.warn('Redis max retries reached — disabling cache');
          return null; // Stop retrying
        }
        return Math.min(times * 200, 2000);
      },
      lazyConnect: true,
      enableOfflineQueue: false,
    });

    redis.on('connect', () => {
      redisAvailable = true;
      logger.info('Redis connected');
    });

    redis.on('error', (err) => {
      if (redisAvailable) {
        logger.error('Redis connection error:', err.message);
      }
      redisAvailable = false;
    });

    redis.on('close', () => {
      redisAvailable = false;
    });

    await redis.connect();
  } catch (error) {
    redisAvailable = false;
    logger.warn('Redis unavailable — running without cache (this is fine for development)');
  }
}

export function isRedisAvailable(): boolean {
  return redisAvailable;
}

export async function disconnectRedis(): Promise<void> {
  if (redis) {
    try {
      await redis.quit();
    } catch {
      // Ignore disconnect errors
    }
    redis = null;
    redisAvailable = false;
  }
}
