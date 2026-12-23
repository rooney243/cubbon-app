import express from 'express'
import { checkTeamAccess } from '../middlewares/checkTeamAccess'
import { checkTableAccess } from '../middlewares/checkTableAccess'
import { requireAuth } from '../middlewares/requireAuth'
import { addRecordController, deleteRecordController, getRecordsController, updateRecordController } from '../controllers/record.controller'
import { checkRecordTableAccess } from '../middlewares/checkRecordTableAccess'
import { validate } from '../middlewares/validate'
import { deleteRecordParamsSchema, getRecordParamsSchema, updateRecordBodySchema, updateRecordParamsSchema } from '../validators/record.validator'
import { requireJson } from '../middlewares/requireJson'

const router=express.Router()

router.post('/:tableId',requireAuth,checkTableAccess,requireJson,addRecordController)

router.get('/:tableId',requireAuth,checkTableAccess,validate({params:getRecordParamsSchema}),getRecordsController)

router.put('/:recordId/column/:columnId',requireAuth,checkTableAccess,checkTeamAccess,checkRecordTableAccess,requireJson,validate({params:updateRecordParamsSchema , body:updateRecordBodySchema}),updateRecordController)

router.delete('/:recordId/table/:tableId',requireAuth,checkTableAccess,checkTeamAccess,checkRecordTableAccess,validate({params:deleteRecordParamsSchema}),deleteRecordController)


export default router