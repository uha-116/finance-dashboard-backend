const recordService = require('../services/recordService');

function createRecord(req, res, next) {
  try {
    const record = recordService.createRecord(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

function getRecords(req, res, next) {
  try {
    const hasFilters = Object.keys(req.query).length > 0;

    if (hasFilters && req.user.role === 'viewer') {
      return next({
        code: 'FORBIDDEN',
        message: 'Viewer cannot use filters'
      });
    }

    const records = recordService.getRecords(req.query);
    res.json({ success: true, data: records });
  } catch (err) {
    next(err);
  }
}

function getRecord(req, res, next) {
  try {
    const record = recordService.getRecordById(req.params.id);
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

function updateRecord(req, res, next) {
  try {
    const record = recordService.updateRecord(req.params.id, req.body);
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
}

function deleteRecord(req, res, next) {
  try {
    recordService.deleteRecord(req.params.id);
    res.status(200).json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord
};