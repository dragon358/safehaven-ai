const Bull = require('bull');
const logger = require('../utils/logger');

// Queue configuration
const queueConfig = {
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || '',
  },
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
    removeOnComplete: 100,
    removeOnFail: 100,
  },
};

// Setup job queues
const setupQueues = () => {
  try {
    // Create queues
    const messageQueue = new Bull('message-queue', queueConfig);
    const campaignQueue = new Bull('campaign-queue', queueConfig);
    const automationQueue = new Bull('automation-queue', queueConfig);
    
    // Set up event handlers for each queue
    [messageQueue, campaignQueue, automationQueue].forEach((queue) => {
      queue.on('error', (error) => {
        logger.error(`Queue ${queue.name} error:`, error);
      });
      
      queue.on('failed', (job, error) => {
        logger.error(`Job ${job.id} in ${queue.name} failed:`, error);
      });
      
      queue.on('completed', (job) => {
        logger.info(`Job ${job.id} in ${queue.name} completed`);
      });
    });
    
    logger.info('Job queues initialized');
    
    return {
      messageQueue,
      campaignQueue,
      automationQueue,
    };
  } catch (error) {
    logger.error('Error setting up job queues:', error);
    throw error;
  }
};

module.exports = {
  setupQueues,
};

