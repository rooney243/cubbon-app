import express from 'express'
import { getAllTodos, getTodoById ,createTodo ,updateTodo , deleteTodo} from '../controllers/todo.controller.js';
import { validate } from '../middlewares/validate.js';
import { createTodoSchema ,todoIdSchema ,getAllTodosSchema,updateTodoSchema} from '../schemas/todo.schema.js';

const router=express.Router()


router.get("/", validate(getAllTodosSchema),getAllTodos)

router.get("/:id",validate(todoIdSchema),getTodoById)

router.post("/",validate(createTodoSchema),createTodo)

router.patch("/:id",validate(updateTodoSchema),updateTodo)

router.delete("/:id",validate(todoIdSchema), deleteTodo)


export default router