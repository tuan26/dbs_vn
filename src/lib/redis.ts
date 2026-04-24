import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

// Singleton for Redis connection
const redis = new Redis(redisUrl, {
  maxRetriesPerRequest: null, // Required by BullMQ
});

export default redis;
