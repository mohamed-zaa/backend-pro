
import User from '../models/users.js';
import Transaction from '../models/transaction.js';

export const getAdminOverview = async (req, res, next) => {
  try {
    // Total registered users
    const totalUsers = await User.countDocuments();

    // Top spending categories
    const topSpendingCategories = await Transaction.aggregate([
      {
        $match: {
          type: 'expense'
        }
      },
      {
        $group: {
          _id: '$category',
          totalSpent: { $sum: '$amount' }
        }
      },
      {
        $sort: { totalSpent: -1 }
      },
      {
        $limit: 5
      }
    ]);

    res.status(200).json({
      success: true,
      totalUsers,
      topSpendingCategories
    });

  } catch (err) {
    next(err);
  }
};
