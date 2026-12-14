import express from "express";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./config/auth.js";
import { corsMiddleware } from "./config/cors.js";

import { cookieParserMiddleware } from "./middlewares/cookieParser.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import todoRouter from './routes/todo.routes.js'
import { requireAuth } from "./middlewares/requireAuth.js";

const app = express();

// CORS
app.use(corsMiddleware);

// Better Auth
app.all("/api/auth/{*any}", toNodeHandler(auth));

// Global Middlewares
app.use(express.json());

app.use(cookieParserMiddleware);


app.get('/',(req,res)=>{
  
    res.json([])

})

app.use('/api/todo',requireAuth,todoRouter)

// Routes will be added here later

// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;