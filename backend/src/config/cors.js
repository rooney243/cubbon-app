import cors from "cors";

export const corsMiddleware = cors({
  origin: [
    "http://localhost:3000",
    "https://cubbon-app.netlify.app" 
  ],
  
  credentials: true,
});