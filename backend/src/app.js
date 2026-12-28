import express from "express";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./config/auth.js";
import { corsMiddleware } from "./config/cors.js";

import { cookieParserMiddleware } from "./middlewares/cookieParser.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import todoRouter from './routes/todo.routes.js'
import tableRouter from './routes/table.routes.js'
import { requireAuth } from "./middlewares/requireAuth.js";
import recordRouter from './routes/record.routes.js'
import columnRouter from './routes/column.routes.js'
import teamRouter from './routes/team.router.js'
import dashboardRouter from './routes/dashboard.routes.js'
import userRouter from './routes/user.routes.js'
import { authLimiter, apiLimiter } from "./middlewares/rateLimit.js";

const app = express();

app.set("trust proxy", 1);
// CORS
app.use(corsMiddleware);

app.use("/api/auth", authLimiter);
// Better Auth
app.all("/api/auth/{*any}", toNodeHandler(auth));

// Global Middlewares
app.use(express.json({limit:"1mb"}));

app.use(cookieParserMiddleware);

app.use("/api", apiLimiter);

app.get('/',(req,res)=>{
  
    res.json([])

})

app.use('/api/todo',requireAuth,todoRouter)
app.use('/api/table',tableRouter)
app.use('/api/record',recordRouter)
app.use('/api/column',columnRouter)
app.use('/api/team',teamRouter)
app.use('/api/dashboard',dashboardRouter)
app.use('/api/user',userRouter)

// Routes will be added here later

// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;