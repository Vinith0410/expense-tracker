const express = require('express');
const router = express.Router();
const FinancialEntry = require('../models/FinancialEntry');

// Create a new entry
router.post('/add', async (req, res) => {
  try {
    const { type, name, amount, description } = req.body;

    const newEntry = new FinancialEntry({
      type,
      name,
      amount,
      description
    });

    const savedEntry = await newEntry.save();
    res.status(201).json(savedEntry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update returned amount for Borrow entries
router.patch('/update-return/:id', async (req, res) => {
  try {
    const { returnedAmount } = req.body;
    const entry = await FinancialEntry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    if (entry.type !== 'Borrow Entry') {
      return res.status(400).json({ error: 'Can only update return amount for Borrow entries' });
    }

    // Add to existing returned amount
    entry.returnedAmount += parseFloat(returnedAmount);

    // Ensure returned amount doesn't exceed original borrow amount
    if (entry.returnedAmount > entry.amount) {
      return res.status(400).json({ error: 'Returned amount cannot exceed borrowed amount' });
    }

    const updatedEntry = await entry.save();
    res.status(200).json(updatedEntry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all entries (optional, but useful)
router.get('/all', async (req, res) => {
  try {
    const entries = await FinancialEntry.find().sort({ date: -1 });
    res.status(200).json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
