'use strict';

const pool = require('../config/db');

// The production app can read existing tables without schema-change permissions.
async function existingTables(names) {
  const [rows] = await pool.query(
    `SELECT TABLE_NAME AS table_name FROM information_schema.TABLES
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN (?)`,
    [names]
  );
  return new Set(rows.map((row) => row.table_name));
}

module.exports = { existingTables };
