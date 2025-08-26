const express = require('express');
const router = express.Router();

// Sub-router imports
const authRoutes = require('./auth');
const userRoutes = require('./users');
const docRoutes = require('./documents');
const healthRoutes = require('./health');

// Mount sub-routers
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/docs', docRoutes);
router.use('/health', healthRoutes);

module.exports = router;
