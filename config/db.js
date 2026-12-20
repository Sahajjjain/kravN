require('dotenv').config();
const mysql = require('mysql2/promise');

const verifyServerIdentity = process.env.DB_SSL_VERIFY === 'true';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,

  // MySQL timestamps are interpreted as UTC.
  timezone: '+00:00',

  ssl: {
    rejectUnauthorized: verifyServerIdentity,
    verifyIdentity: verifyServerIdentity
  }
});

module.exports = pool;
