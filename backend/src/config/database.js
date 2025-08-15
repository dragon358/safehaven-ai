const { Model } = require('objection');
const Knex = require('knex');
const logger = require('../utils/logger');

// Initialize knex
const knex = Knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'safehaven',
  },
  pool: {
    min: 2,
    max: 10,
  },
  migrations: {
    directory: '../db/migrations',
    tableName: 'knex_migrations',
  },
  seeds: {
    directory: '../db/seeds',
  },
  debug: process.env.NODE_ENV === 'development',
});

// Setup database connection
const setupDatabase = () => {
  try {
    // Give the knex instance to objection
    Model.knex(knex);
    logger.info('Database connection established');
    
    // Run migrations if in development mode
    if (process.env.NODE_ENV === 'development') {
      knex.migrate.latest()
        .then(() => {
          logger.info('Migrations completed');
        })
        .catch((err) => {
          logger.error('Error running migrations:', err);
        });
    }
  } catch (error) {
    logger.error('Error connecting to database:', error);
    process.exit(1);
  }
};

module.exports = {
  knex,
  setupDatabase,
};

