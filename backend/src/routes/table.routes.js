import express from "express"
import { requireAuth } from "../middlewares/requireAuth.js"
import { requireRole } from "../middlewares/requireRole.js"
import { addTableController, assignTableToTeamController, assignTeamsToTableController, deleteTableByIdController, getMyTableController, getTableAssignmentDataController, getTableByIdController, getTablesController, updateTableController } from "../controllers/table.controller.js"
import { assignTableToTeamParamsSchema, createTableBodySchema, deleteTableParamsSchema, getTableParamsSchema, updateTableBodySchema, updateTableParamsSchema } from "../validators/table.validator.js"
import { requireJson } from "../middlewares/requireJson.js"
import { validate } from "../middlewares/validate.js"

const router=express.Router()


router.get('/assignment-data',requireAuth,requireRole('admin'),getTableAssignmentDataController)

router.get('/',requireAuth,requireRole('admin'),getTablesController)

router.get('/:tableId',requireAuth,requireRole('admin'),validate({params:getTableParamsSchema}),getTableByIdController)

router.get('/my-table', requireAuth, getMyTableController)

router.post('/',requireAuth,requireRole('admin'),requireJson,validate({body:createTableBodySchema}),addTableController)

router.delete('/:tableId',requireAuth,requireRole('admin'),validate({params:deleteTableParamsSchema}),deleteTableByIdController)

router.put('/:tableId',requireAuth,requireRole('admin'),requireJson,validate({params:updateTableParamsSchema , body:updateTableBodySchema}),updateTableController)


router.patch(
  '/:tableId/teams',
  requireAuth,
  requireRole('admin'),
  validate({ params: tableIdSchema, body: assignTeamsSchema }),
  assignTeamsToTableController
)
export default router