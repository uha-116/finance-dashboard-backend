const db = require('../config/db');

const initDB = () => {


    // USERS TABLE
   db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT CHECK(role IN ('viewer', 'analyst', 'admin')) NOT NULL,
    is_active INTEGER CHECK(is_active IN (0,1)) DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

    // FINANCIAL RECORDS TABLE
    db.prepare(`
  CREATE TABLE IF NOT EXISTS financial_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount NUMERIC NOT NULL,
    type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
    category TEXT NOT NULL,
    date DATE NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

db.prepare(`CREATE INDEX IF NOT EXISTS idx_records_date ON financial_records(date)`).run();
db.prepare(`CREATE INDEX IF NOT EXISTS idx_records_category ON financial_records(category)`).run();
db.prepare(`CREATE INDEX IF NOT EXISTS idx_records_type ON financial_records(type)`).run();

  


console.log('Tables initialized');
};



module.exports = initDB;