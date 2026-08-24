const errorHandler = (err, req, res, next) => {
  console.error('[Error Details]:', err.name, err.message);

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      success: false,
      errorType: 'ValidationError',
      message: 'Validation failed for request data',
      errors: messages
    });
  }

  // Mongoose Duplicate Key Error (e.g. unique email)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      errorType: 'DuplicateFieldError',
      message: `A record with this ${field} already exists.`
    });
  }

  // Cast Error (Invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      errorType: 'CastError',
      message: `Invalid resource identifier format: ${err.value}`
    });
  }

  // Generic/Unhandled Server Error
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

module.exports = errorHandler;
