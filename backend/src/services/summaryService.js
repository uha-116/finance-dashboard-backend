const summaryModel = require('../models/summaryModel');

// SUMMARY
function getSummary() {
  const income = summaryModel.getTotalByType('income').total || 0;
  const expense = summaryModel.getTotalByType('expense').total || 0;

  const netBalance = income - expense;

  const categoryTotals = summaryModel.getTotalsByCategory();
  const recentActivity = summaryModel.getRecentRecords(10);

  return {
    totalIncome: income,
    totalExpenses: expense,
    netBalance,
    categoryTotals,
    recentActivity
  };
}

function formatTrends(data, key) {
  const result = {};

  data.forEach(row => {
    const k = `${row.year}-${row[key]}`;

    if (!result[k]) {
      result[k] = {
        year: row.year,
        [key]: row[key],
        income: 0,
        expense: 0
      };
    }

    result[k][row.type] = row.total;
  });

  return Object.values(result);
}

function getTrends() {
  const monthlyRaw = summaryModel.getMonthlyTrends();
  const weeklyRaw = summaryModel.getWeeklyTrends();

  return {
    monthly: formatTrends(monthlyRaw, 'month'),
    weekly: formatTrends(weeklyRaw, 'week')
  };
}

module.exports = {
  getSummary,
  getTrends
};