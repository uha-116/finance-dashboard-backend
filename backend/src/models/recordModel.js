const db = require('../config/db');

// CREATE
function createRecord(data) {
  const stmt = db.prepare(`
    INSERT INTO financial_records (amount, type, category, date, notes)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    data.amount,
    data.type,
    data.category,
    data.date,
    data.notes || null
  );

  return result;
}

// FIND BY ID
function findRecordById(id) {
  return db.prepare(`SELECT * FROM financial_records WHERE id = ?`).get(id);
}

// FIND ALL WITH FILTERS
function findAllRecords(filters) {
  let query = `SELECT * FROM financial_records WHERE 1=1`;
  const params = [];

  if (filters.type) {
    query += ` AND type = ?`;
    params.push(filters.type);
  }

  if (filters.category) {
    query += ` AND category = ?`;
    params.push(filters.category.toLowerCase().trim());
  }

  if (filters.from) {
    query += ` AND date >= ?`;
    params.push(filters.from);
  }

  if (filters.to) {
    query += ` AND date <= ?`;
    params.push(filters.to);
  }

  return db.prepare(query).all(...params);
}

// UPDATE
function updateRecord(id, updates) {
  const stmt = db.prepare(`
    UPDATE financial_records
    SET amount = ?, type = ?, category = ?, date = ?, notes = ?
    WHERE id = ?
  `);

  return stmt.run(
    updates.amount,
    updates.type,
    updates.category,
    updates.date,
    updates.notes,
    id
  );
}

// DELETE
function deleteRecord(id) {
  return db.prepare(`DELETE FROM financial_records WHERE id = ?`).run(id);
}

module.exports = {
  createRecord,
  findRecordById,
  findAllRecords,
  updateRecord,
  deleteRecord
};