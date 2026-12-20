export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON request.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request is too large.' });
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(err.errors).map(([key, value]) => [key, value.message]));
    return res.status(400).json({ message: 'Validation failed.', errors });
  }
  if (err.name === 'MongoServerSelectionError' || err.name === 'MongooseServerSelectionError') {
    return res.status(503).json({ message: 'The database is temporarily unavailable.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
}
