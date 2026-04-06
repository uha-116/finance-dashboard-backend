const recordModel = require('../models/recordModel');
const errorCodes = require('../utils/errorCodes');

function validateRecord(data) {
  if (data.amount !== undefined && data.amount <= 0) {
    throw {
      code: errorCodes.VALIDATION_ERROR,
      message: 'Amount must be greater than 0'
    };
  }

  if (data.type && !['income', 'expense'].includes(data.type)) {
    throw {
      code: errorCodes.VALIDATION_ERROR,
      message: 'Invalid type'
    };
  }

  if (data.date) {
    const inputDate = new Date(data.date);
    const today = new Date();

    if (inputDate > today) {
      throw {
        code: errorCodes.VALIDATION_ERROR,
        message: 'Date cannot be in the future'
      };
    }
  }

  if (data.category && data.category.trim() === '') {
    throw {
      code: errorCodes.VALIDATION_ERROR,
      message: 'Category cannot be empty'
    };
  }
}

// CREATE
function createRecord(data) {
  validateRecord(data);

  const result = recordModel.createRecord({
    ...data,
    category: data.category.toLowerCase().trim()
  });

  return getRecordById(result.lastInsertRowid);
}

// GET ONE
function getRecordById(id) {
  const record = recordModel.findRecordById(id);

  if (!record) {
    throw {
      code: errorCodes.NOT_FOUND,
      message: 'Record not found'
    };
  }

  return record;
}

// GET ALL
function getRecords(filters) {
  return recordModel.findAllRecords(filters);
}

// UPDATE
function updateRecord(id, updates) {
  const existing = recordModel.findRecordById(id);

  if (!existing) {
    throw {
      code: errorCodes.NOT_FOUND,
      message: 'Record not found'
    };
  }

  validateRecord(updates);

  recordModel.updateRecord(id, {
    amount: updates.amount ?? existing.amount,
    type: updates.type ?? existing.type,
    category: updates.category
      ? updates.category.toLowerCase().trim()
      : existing.category,
    date: updates.date ?? existing.date,
    notes: updates.notes ?? existing.notes
  });

  return getRecordById(id);
}

// DELETE
function deleteRecord(id) {
  const existing = recordModel.findRecordById(id);

  if (!existing) {
    throw {
      code: errorCodes.NOT_FOUND,
      message: 'Record not found'
    };
  }

  recordModel.deleteRecord(id);
}

module.exports = {
  createRecord,
  getRecordById,
  getRecords,
  updateRecord,
  deleteRecord
};