const Database = require('better-sqlite3');

const db = new Database(process.env.DB_PATH || 'database.db');

console.log('Connected to SQLite database');

module.exports = db;