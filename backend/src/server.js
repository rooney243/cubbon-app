import "dotenv/config";
import app from "./app.js";
import { prisma } from "./config/prisma.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
try {
await prisma.$connect();

console.log("Database connected successfully!");

const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

    server.requestTimeout = 30 * 1000;
    server.headersTimeout = 35 * 1000;

} catch (error) {
console.error("Server startup failed:", error);
process.exit(1);
}
};

startServer();