const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// Add Expense
router.post("/add", async (req, res) => {
  try {
    const { userId, title, amount, category } = req.body;
    const parsedAmount = Number(amount);

    if (!userId || !title || !category || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({
        msg: "Please provide valid userId, title, amount (> 0), and category",
      });
    }

    const expense = new Expense({
      userId,
      title,
      amount: parsedAmount,
      category
    });

    await expense.save();

    res.json({ msg: "Expense added" });
  } catch (err) {
    console.error("Add expense error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get Expenses
router.get("/:userId", async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.params.userId });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Expense
router.delete("/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ msg: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;