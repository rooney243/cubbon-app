import { findAllTodos, createTodoField,findTodoById ,updateTodoField ,deleteTodoField} from "../services/todo.service.js";

export const getAllTodos = async (req, res) => {
  const { page, limit, sortOrder } = req.query;

  const { todos, total } = await findAllTodos(req.user.id, {
  page,
  limit,
  sortOrder,
});

const totalPages = Math.ceil(total / limit);


console.log('todos=',todos);

  res.status(200).json({
    success: true,
    message: "Todos retrieved successfully",
    data: {
  todos,
  pagination: {
    total,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  },
},
  });
};

export const getTodoById= async (req,res)=>{

            const data=await findTodoById(  req.validated.params.id,req.user.id)
           if(!data){
            return res.status(404).json({
                message: `Todo with id ${req.validated.params.id} not found`,
                success: false
            })
        }
           
            res.status(200).json({success:true,message: `Get todo with id ${  req.validated.params.id}`, data});
            
}


export const createTodo= async(req,res)=>{

console.log(req.body);

    const todoData = await createTodoField(
  req.body,
  req.user.id
);

    res.status(201).json({message: "Create a new todo",success:true, data: todoData});

    // res.send("Create a new todo")

}

export const updateTodo= async(req,res)=>{

const data = await updateTodoField({
  ...req.body,
  id: req.params.id
}, req.user.id);

res.status(200).json({
  message: `Update todo with id ${req.validated.params.id}`,
  success: true,
  data
});    // res.send(`Update todo with id ${req.params.id}`)
}

export const deleteTodo= async(req,res)=>{
    const deletefromDataBase=await deleteTodoField(req.params.id , req.user.id)
    res.status(200).json({message: `Delete todo with id ${req.params.id}`,success:true,   data: deletefromDataBase});
    // res.send(`Delete todo with id ${req.params.id}`)
}