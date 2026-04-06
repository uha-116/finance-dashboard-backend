const db = require('../config/db');

// TOTAL BY TYPE
function getTotalByType(type) {
  return db
    .prepare(`SELECT SUM(amount) as total FROM financial_records WHERE type = ?`)
    .get(type);
}

// CATEGORY TOTALS
function getTotalsByCategory() {
  return db.prepare(`
    SELECT category, type, SUM(amount) as total
    FROM financial_records
    GROUP BY category, type
  `).all();
}

// RECENT RECORDS
function getRecentRecords(limit = 10) {
  return db.prepare(`
    SELECT * FROM financial_records
    ORDER BY date DESC
    LIMIT ?
  `).all(limit);
}

// MONTHLY TRENDS
function getMonthlyTrends() {
  return db.prepare(`
    SELECT 
      strftime('%Y', date) as year,
      strftime('%m', date) as month,
      type,
      SUM(amount) as total
    FROM financial_records
    GROUP BY year, month, type
    ORDER BY year, month
  `).all();
}

// WEEKLY TRENDS
function getWeeklyTrends() {
  return db.prepare(`
    SELECT 
      strftime('%Y', date) as year,
      strftime('%W', date) as week,
      type,
      SUM(amount) as total
    FROM financial_records
    GROUP BY year, week, type
    ORDER BY year, week
  `).all();
}

module.exports = {
  getTotalByType,
  getTotalsByCategory,
  getRecentRecords,
  getMonthlyTrends,
  getWeeklyTrends
};