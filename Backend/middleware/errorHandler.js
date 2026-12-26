/**
 * Centralized Express error-handling middleware.
 * Normalizes operational, validation, and unexpected errors into a consistent JSON shape.
 */
export function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle malformed JSON request bodies
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON payload";
  } else if (err.type === "entity.too.large") {
    statusCode = 413;
    message = "Request payload too large";
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors || {})
      .map((e) => e.message)
      .join(", ") || "Validation failed";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path || "identifier"}`;
  }

  if (statusCode >= 500) {
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);
  }

  const isProd = process.env.NODE_ENV === "production";
  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && isProd ? "Internal Server Error" : message,
  });
}
