const { createClient } = require('redis');
const logger = require('../utils/logger');

// Create Redis client
const redisClient = createClient({
  url: `redis://${process.env.REDIS_PASSWORD ? `:${process.env.REDIS_PASSWORD}@` : ''}${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`,
});

// Setup Redis connection
const setupRedis = async () => {
  try {
    redisClient.on('error', (err) => {
      logger.error('Redis Client Error:', err);
    });

    redisClient.on('connect', () => {
      logger.info('Redis client connected');
    });

    await redisClient.connect();
  } catch (error) {
    logger.error('Error connecting to Redis:', error);
  }
};

module.exports = {
  redisClient,
  setupRedis,
};

