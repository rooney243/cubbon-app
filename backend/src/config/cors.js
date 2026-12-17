import cors from "cors";

export const corsMiddleware = cors({
  origin: [
    "http://localhost:3000",
    "https://cubbon-app.netlify.app" ,
"    https://cubbon-app.cubonapp.workers.dev/login"
  ],
  
  credentials: true,
});