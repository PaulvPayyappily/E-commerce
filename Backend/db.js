const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',        
  host: 'localhost',
  database: 'E-commerce',       
  password: '2231',     
  port: 5432
});

module.exports = pool;