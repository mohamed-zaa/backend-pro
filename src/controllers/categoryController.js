
const categories = [
  'Food',
  'Transport',
  'Salary',
  'Business',
  'Shopping',
  'Bills',
  'Health',
  'Education',
  'Entertainment',
  'Other'
];

// GET CATEGORIES
export const getCategories = (req, res) => {
  res.status(200).json({
    success: true,
    count: categories.length,
    categories
  });
};
