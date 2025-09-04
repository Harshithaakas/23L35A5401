// loggingMiddleware.js
// Simple custom middleware for logging requests

function loggingMiddleware(req, res, next) {
  const now = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;

  console.log(`[${now}] ${method} ${url}`);

  next(); // pass control to the next handler
}

module.exports = loggingMiddleware;
