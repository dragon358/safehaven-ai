require('dotenv').config();
const { setupDatabase } = require('./config/database');
const { setupRedis } = require('./config/redis');
const { setupQueues } = require('./config/queues');
const logger = require('./utils/logger');

// Initialize database and Redis connections
setupDatabase();
setupRedis();

// Initialize and process job queues
const queues = setupQueues();

// Process message queue
queues.messageQueue.process(async (job) => {
  try {
    logger.info(`Processing message job ${job.id}`);
    const { channel, message } = job.data;
    
    // Process message based on channel type
    switch (channel) {
      case 'whatsapp':
        // Process WhatsApp message
        logger.info(`Sending WhatsApp message: ${JSON.stringify(message)}`);
        // TODO: Implement WhatsApp message sending logic
        break;
      
      case 'telegram':
        // Process Telegram message
        logger.info(`Sending Telegram message: ${JSON.stringify(message)}`);
        // TODO: Implement Telegram message sending logic
        break;
      
      case 'sms':
        // Process SMS message
        logger.info(`Sending SMS message: ${JSON.stringify(message)}`);
        // TODO: Implement SMS message sending logic
        break;
      
      case 'email':
        // Process Email message
        logger.info(`Sending Email message: ${JSON.stringify(message)}`);
        // TODO: Implement Email message sending logic
        break;
      
      default:
        throw new Error(`Unsupported channel type: ${channel}`);
    }
    
    return { success: true };
  } catch (error) {
    logger.error(`Error processing message job ${job.id}:`, error);
    throw error;
  }
});

// Process campaign queue
queues.campaignQueue.process(async (job) => {
  try {
    logger.info(`Processing campaign job ${job.id}`);
    const { campaign } = job.data;
    
    // TODO: Implement campaign processing logic
    logger.info(`Processing campaign: ${JSON.stringify(campaign)}`);
    
    return { success: true };
  } catch (error) {
    logger.error(`Error processing campaign job ${job.id}:`, error);
    throw error;
  }
});

// Process automation queue
queues.automationQueue.process(async (job) => {
  try {
    logger.info(`Processing automation job ${job.id}`);
    const { automation, trigger } = job.data;
    
    // TODO: Implement automation processing logic
    logger.info(`Processing automation: ${JSON.stringify(automation)} with trigger: ${JSON.stringify(trigger)}`);
    
    return { success: true };
  } catch (error) {
    logger.error(`Error processing automation job ${job.id}:`, error);
    throw error;
  }
});

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down worker gracefully');
  
  // Close all queue connections
  await Promise.all(Object.values(queues).map(queue => queue.close()));
  
  process.exit(0);
});

logger.info('Worker started successfully');

