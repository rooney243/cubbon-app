import express from "express";
import { requireAuth } from "../middlewares/requireAuth.js";
import { requireRole } from "../middlewares/requireRole.js";
import { banUserController, getAllActiveUsersController, getAllUsersController, getUserByIdController, unbanUserController, updateUserRoleController } from "../controllers/user.controller.js";

const router=express.Router()

router.get('/',requireAuth,requireRole('admin'),getAllUsersController)
router.get('/users',requireAuth,requireRole('admin'),getAllActiveUsersController)
router.get('/:userId/',requireAuth,requireRole('admin'),getUserByIdController)
router.patch("/:userId/role",requireAuth,requireRole('admin'), updateUserRoleController)
router.patch("/:userId/ban",requireAuth,requireRole('admin'), banUserController)
router.patch("/:userId/unban",requireAuth,requireRole('admin'), unbanUserController)
export default router