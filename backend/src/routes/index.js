const express = require('express');
const authRoutes = require('./auth');
const userRoutes = require('./users');
const contactRoutes = require('./contacts');
const messagingRoutes = require('./messaging');
const campaignRoutes = require('./campaigns');
const automationRoutes = require('./automations');
const productRoutes = require('./products');
const orderRoutes = require('./orders');
const analyticsRoutes = require('./analytics');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

// API version
router.get('/version', (req, res) => {
  res.status(200).json({
    status: 'success',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/contacts', contactRoutes);
router.use('/messaging', messagingRoutes);
router.use('/campaigns', campaignRoutes);
router.use('/automations', automationRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/analytics', analyticsRoutes);

// 404 handler for undefined routes
router.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

module.exports = router;

