const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'db', // Crucial: This tells Docker to look for the 'db' container, not localhost
  database: process.env.DB_NAME || 'E-commerce', 
  password: process.env.DB_PASSWORD || '2231', 
  port: process.env.DB_PORT || 5432
});

module.exports = pool;