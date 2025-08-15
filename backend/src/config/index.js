const { knex, setupDatabase } = require('./database');
const { redisClient, setupRedis } = require('./redis');
const { setupQueues } = require('./queues');

module.exports = {
  knex,
  setupDatabase,
  redisClient,
  setupRedis,
  setupQueues,
};

