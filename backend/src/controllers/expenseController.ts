import { Request, Response } from 'express';
import { Expense } from '../models/Expense';

export class ExpenseController {
  static async getAllExpenses(req: Request, res: Response) {
    try {
      const expenses = await Expense.find({ where: { user: req.user } });
      res.json(expenses);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching expenses' });
    }
  }

  static async createExpense(req: Request, res: Response) {
    try {
      const { category, amount, date } = req.body;
      const expense = await Expense.create({
        category,
        amount,
        date,
        user: req.user,
      }).save();
      
      res.status(201).json({ message: 'Expense created', expense });
    } catch (error) {
      res.status(500).json({ error: 'Error creating expense' });
    }
  }

  static async updateExpense(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { category, amount, date } = req.body;
      const expense = await Expense.findOne({ where: { id } });

      if (!expense) return res.status(404).json({ error: 'Expense not found' });

      expense.category = category || expense.category;
      expense.amount = amount || expense.amount;
      expense.date = date || expense.date;

      await expense.save();
      res.json({ message: 'Expense updated', expense });
    } catch (error) {
      res.status(500).json({ error: 'Error updating expense' });
    }
  }

  static async deleteExpense(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const expense = await Expense.findOne({ where: { id } });

      if (!expense) return res.status(404).json({ error: 'Expense not found' });

      await expense.remove();
      res.json({ message: 'Expense deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Error deleting expense' });
    }
  }
}
