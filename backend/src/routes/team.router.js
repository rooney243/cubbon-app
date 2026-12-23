import express from 'express'
import { requireAuth } from '../middlewares/requireAuth'
import { requireRole } from '../middlewares/requireRole'
import { addTeamController, addUserToTeamController, deleteTeamController, getAllTeamsController, removeUserFromTeamController, updateTeamController } from '../controllers/team.controller'
import { validate } from '../middlewares/validate'
import { createTeamBodySchema, deleteTeamParamsSchema, deleteUserTeamParamsSchema, updateTeamBodySchema, updateTeamParamsSchema, updateUserTeamParamsSchema } from '../validators/team.validator'
import { requireJson } from '../middlewares/requireJson'

const router=express.Router()

router.get('/',requireAuth,requireRole('admin'),getAllTeamsController)

router.post('/',requireAuth,requireRole('admin'),requireJson,validate({body:createTeamBodySchema}),addTeamController)

router.put('/:teamId',requireAuth,requireRole('admin'),requireJson,validate({body:updateTeamBodySchema,params:updateTeamParamsSchema}),updateTeamController)

router.delete('/:teamId',requireAuth,requireRole('admin'),validate({params:deleteTeamParamsSchema}),deleteTeamController)

router.put('/:teamId/users/:userId', requireAuth, requireRole('admin'), requireJson,validate({params:updateUserTeamParamsSchema}),addUserToTeamController)

router.delete('/users/:userId', requireAuth, requireRole('admin'),validate({params:deleteUserTeamParamsSchema}), removeUserFromTeamController)

export default router