
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const formatted = result.error.format();

    const errors = Object.entries(formatted)
      .filter(([field]) => field !== '_errors')
      .map(([field, details]) => ({
        field,
        message: details?._errors?.[0] || 'Invalid input'
      }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  req.validatedData = result.data;
  next();
};
