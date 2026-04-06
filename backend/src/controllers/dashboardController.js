const summaryService = require('../services/summaryService');

function getSummary(req, res, next) {
  try {
    const data = summaryService.getSummary();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

function getTrends(req, res, next) {
  try {
    const data = summaryService.getTrends();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSummary,
  getTrends
};