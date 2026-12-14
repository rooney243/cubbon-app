export const errorHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Prisma: Record not found
  if (err.code === "P2025") {
    statusCode = 404;
    message = "Todo not found";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};