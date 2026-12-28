import express from 'express'
import { checkTeamAccess } from '../middlewares/checkTeamAccess.js'
import { checkTableAccess } from '../middlewares/checkTableAccess.js'
import { requireAuth } from '../middlewares/requireAuth.js'
import {  addRecordController, deleteRecordController, getRecordsController, updateRecordController } from '../controllers/record.controller.js'
import { checkRecordTableAccess } from '../middlewares/checkRecordTableAccess.js'
import { validate } from '../middlewares/validate.js'
import { deleteRecordParamsSchema, getRecordParamsSchema, updateRecordBodySchema, updateRecordParamsSchema } from '../validators/record.validator.js'
import { requireJson } from '../middlewares/requireJson.js'

const router=express.Router()

router.post('/:tableId',requireAuth,checkTableAccess,requireJson,addRecordController)

router.get('/:tableId',requireAuth,checkTableAccess,validate({params:getRecordParamsSchema}),getRecordsController)

router.put('/:recordId/column/:columnId',requireAuth,checkTableAccess,checkTeamAccess,checkRecordTableAccess,requireJson,validate({params:updateRecordParamsSchema , body:updateRecordBodySchema}),updateRecordController)

router.delete('/:recordId/table/:tableId',requireAuth,checkTableAccess,checkTeamAccess,checkRecordTableAccess,validate({params:deleteRecordParamsSchema}),deleteRecordController)

export default router