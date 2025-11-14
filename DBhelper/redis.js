const Redis = require('redis');

let redisClient = null;

const connectToRedis = async () => {
  try {
    if (!redisClient) {
      redisClient = Redis.createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379'
      });

      redisClient.on('error', (err) => {
        console.log('Redis Client Error:', err);
      });

      redisClient.on('connect', () => {
        console.log('Redis Client Connected');
      });

      await redisClient.connect();
    }
    return redisClient;
  } catch (err) {
    console.error('Redis connection error:', err);
    throw err;
  }
};

const getRedisClient = () => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  return redisClient;
};

const closeRedis = async () => {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
    console.log('Redis connection closed');
  }
};

module.exports = {
  connectToRedis,
  getRedisClient,
  closeRedis
}; 