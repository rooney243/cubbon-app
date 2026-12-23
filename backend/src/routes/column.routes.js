import express from'express'
import { requireAuth } from '../middlewares/requireAuth.js'
import { checkColumnTableAccess } from '../middlewares/checkColumnTableAccess.js'
import { addColumnController, addColumnMappingController, deleteColumnController, deleteColumnMappingController, getColumnMappingsController, updateColumnController } from '../controllers/column.controller.js'
import { requireRole } from '../middlewares/requireRole.js'
import { validate } from '../middlewares/validate.js'
import { createColumnBodySchema, createColumnMappingParamsSchema, createColumnParamsSchema, deleteColumnParamsSchema, getColumnParamsSchema, updateColumnBodySchema, updateColumnParamsSchema } from '../validators/column.validator.js'
import { requireJson } from '../middlewares/requireJson.js'

const router = express.Router()

router.post('/mappings/source/:sourceId/target/:targetId', requireAuth, requireRole('admin'),requireJson,validate({params: createColumnMappingParamsSchema}) ,addColumnMappingController)

router.delete('/mappings/source/:sourceId/target/:targetId', requireAuth, requireRole('admin'),validate({
    params: deleteColumnParamsSchema
}) ,deleteColumnMappingController)

router.get('/mappings/source/:sourceId', requireAuth, requireRole('admin'),validate({params:getColumnParamsSchema}), getColumnMappingsController)




router.post('/:tableId', requireAuth, requireRole('admin'),requireJson,validate({params: createColumnParamsSchema,body:createColumnBodySchema}) , addColumnController)

router.put('/:columnId/table/:tableId', requireAuth, requireRole('admin'),checkColumnTableAccess,requireJson,validate({
    params: updateColumnParamsSchema,
    body: updateColumnBodySchema
}), updateColumnController)

router.delete('/:columnId/table/:tableId', requireAuth, requireRole('admin'), checkColumnTableAccess,validate({
    params: deleteColumnParamsSchema
}), deleteColumnController)

export default router