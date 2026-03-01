const mongoose = require('mongoose');

const FinancialEntrySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['Income Entry', 'Outcome Entry', 'Borrow Entry']
  },
  name: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  returnedAmount: {
    type: Number,
    default: 0
  },
  description: {
    type: String
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FinancialEntry', FinancialEntrySchema);
