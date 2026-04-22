const Expense = require('../models/Expense');

exports.addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    const newExpense = new Expense({
      userId: req.user.id, // From auth middleware [cite: 33]
      title,
      amount,
      category,
      date
    });
    const expense = await newExpense.save();
    res.json(expense);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.getExpenses = async (req, res) => {
  try {
    // Only fetch expenses belonging to the logged-in user [cite: 25]
    const expenses = await Expense.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};