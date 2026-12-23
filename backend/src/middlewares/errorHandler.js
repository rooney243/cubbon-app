export const errorHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = 500;
  let message = "Internal Server Error";

  if (err.code === "P2025") {
    statusCode = 404;
    message = "Resource not found";
  } else if (err.statusCode && err.statusCode < 500) {
    statusCode = err.statusCode;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};