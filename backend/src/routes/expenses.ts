import { Router } from "express";
import { Expense } from "../models/Expense";
import  AppDataSource  from "../config/database";
import { authenticateJWT } from "../middlewares/auth";

const router = Router();

// Create a new expense
router.post("/", authenticateJWT, async (req, res) => {
  const { category, amount, date } = req.body;

  const expense = new Expense();
  expense.category = category;
  expense.amount = amount;
  expense.date = new Date(date);
  expense.user = req.user; // The authenticated user

  await AppDataSource.manager.save(expense);
  return res.status(201).json({ message: "Expense created", expense });
});

// Get all expenses for the authenticated user
router.get("/", authenticateJWT, async (req, res) => {
  const expenses = await AppDataSource.getRepository(Expense).find({
    where: { user: req.user.userId },
  });

  return res.json(expenses);
});

// Update an existing expense
router.put("/:id", authenticateJWT, async (req, res) => {
  const { id } = req.params;
  const { category, amount, date } = req.body;

  const expense = await AppDataSource.getRepository(Expense).findOne({ where: { id: parseInt(id) } });

  if (!expense) {
    return res.status(404).json({ message: "Expense not found" });
  }

  expense.category = category;
  expense.amount = amount;
  expense.date = new Date(date);

  await AppDataSource.manager.save(expense);
  return res.json({ message: "Expense updated", expense });
});

// Delete an expense
router.delete("/:id", authenticateJWT, async (req, res) => {
  const { id } = req.params;

  const expense = await AppDataSource.getRepository(Expense).findOne({ where: { id: parseInt(id) } });

  if (!expense) {
    return res.status(404).json({ message: "Expense not found" });
  }

  await AppDataSource.manager.remove(expense);
  return res.json({ message: "Expense deleted" });
});

export default router;
