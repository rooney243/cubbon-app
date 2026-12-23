import express from "express";
import { requireAuth } from "../middlewares/requireAuth.js";
import { requireRole } from "../middlewares/requireRole.js";
import { getDashboardController } from "../controllers/dashboard.controller.js";

const router=express.Router()


router.get('/',requireAuth,requireRole('admin'),getDashboardController)


export default router