const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const expCtrl = require('../controllers/expenseController');
const auth = require('../middleware/auth');

// Public routes 
router.post('/register', userCtrl.register);
router.post('/login', userCtrl.login);

// Protected routes (require token) [cite: 24, 25, 29]
router.post('/expense', auth, expCtrl.addExpense);
router.get('/expenses', auth, expCtrl.getExpenses);

module.exports = router;