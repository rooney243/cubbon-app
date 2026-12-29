import express from 'express'
import { requireAuth } from '../middlewares/requireAuth.js'
import { requireRole } from '../middlewares/requireRole.js'
import { addTeamController, addUserToTeamController, deleteTeamController, getAllTeamsController, getTeamByIdController, removeUserFromTeamController, updateTeamController } from '../controllers/team.controller.js'
import { validate } from '../middlewares/validate.js'
import { createTeamBodySchema, deleteTeamParamsSchema, deleteUserTeamParamsSchema, getTeamParamsSchema, updateTeamBodySchema, updateTeamParamsSchema, updateUserTeamParamsSchema } from '../validators/team.validator.js'
import { requireJson } from '../middlewares/requireJson.js'

const router=express.Router()

router.get('/',requireAuth,requireRole('admin'),getAllTeamsController)

router.post('/',requireAuth,requireRole('admin'),requireJson,validate({body:createTeamBodySchema}),addTeamController)

router.get('/:teamId',requireAuth,requireRole('admin'),validate({params:getTeamParamsSchema}),getTeamByIdController)

router.patch('/:teamId',requireAuth,requireRole('admin'),requireJson,validate({body:updateTeamBodySchema,params:updateTeamParamsSchema}),updateTeamController)

router.delete('/:teamId',requireAuth,requireRole('admin'),validate({params:deleteTeamParamsSchema}),deleteTeamController)

router.put('/:teamId/members/:userId', requireAuth, requireRole('admin'), requireJson,validate({params:updateUserTeamParamsSchema}),addUserToTeamController)

router.delete('/members/:userId', requireAuth, requireRole('admin'),validate({params:deleteUserTeamParamsSchema}), removeUserFromTeamController)


export default router