
import Transaction from '../models/transaction.js';

// CREATE TRANSACTION
export const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date } = req.validatedData;

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      date
    });

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      transaction
    });

  } catch (err) {
    next(err);
  }
};

// GET ALL USER TRANSACTIONS
export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({
      user: req.user._id
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions
    });

  } catch (err) {
    next(err);
  }
};


// MONTHLY SUMMARY
export const getMonthlySummary = async (req, res, next) => {
  try {
    const now = new Date();

    const startDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const endDate = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    const summary = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: {
            $gte: startDate,
            $lt: endDate
          }
        }
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    const income = summary.find(
      item => item._id === 'income'
    )?.total || 0;

    const expense = summary.find(
      item => item._id === 'expense'
    )?.total || 0;

    res.status(200).json({
      success: true,
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    });

  } catch (err) {
    next(err);
  }
};


// UPDATE TRANSACTION
export const updateTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id
      },
      req.validatedData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction updated successfully',
      transaction
    });

  } catch (err) {
    next(err);
  }
};

 // DELETE TRANSACTION
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully'
    });

  } catch (err) {
    next(err);
  }
};



