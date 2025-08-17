import express from 'express';
import { ExpenseController } from '../controllers/expenseController';

const router = express.Router();

router.get('/', ExpenseController.getAllExpenses);
router.post('/', ExpenseController.createExpense);
router.put('/:id', ExpenseController.updateExpense);
router.delete('/:id', ExpenseController.deleteExpense);

export default router;
