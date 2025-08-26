'use strict';
require('dotenv').config();

const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    name: process.env.DB_NAME || 'octodock',
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
  },
  jwtSecret: process.env.JWT_SECRET || 'secret',
  apiKeys: {
    google: process.env.GOOGLE_API_KEY || '',
  },
  featureFlags: {
    enableNewEndpoint: process.env.ENABLE_NEW_ENDPOINT === 'true',
  },
};

module.exports = config;
