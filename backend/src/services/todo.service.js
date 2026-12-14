import { prisma } from "../config/prisma.js";

export const findAllTodos = async (userId, options) => {
  const { page, limit, sortOrder } = options;

  const skip = (+page - 1) * +limit;

    const where = { userId };

  const [todos, total] = await Promise.all([
    prisma.todo.findMany({
    //   where,
      take: +limit,
      skip,
      orderBy: {
        createdAt: sortOrder,
      },
      include:{
        team:true
      }
    }),
    prisma.todo.count({
    //   where,
    }),
  ]);
  return { todos, total };
};

export const findTodoById= async (id,userId)=>{

    const todo=await prisma.todo.findFirst({
        where:{
            id,userId
        }
    })

    return todo;
}


export const createTodoField= async (data,userId)=>{

    const {
        describe,
        zone,
        feeder,
        startPoint,
        trid,
        team,
             smid,
        enclouser
    }=data


    const todo=await prisma.todo.create({
        data:{

        describe,
        zone,
        feeder,
        startPoint,
        trid,
        Team:team,
        team:{
            connect:{
                id:team
            }
        },
        // userId     ,
        smid,
        enclouser
        }
    })
return todo
}


export const updateTodoField= async (data,userId)=>{

    const {id, ...updatedData}=data

    const updateData=await prisma.todo.update({
        data:{
            ...updatedData
        },
        where:{
            id,
        }
    })
    return updateData
}

export const deleteTodoField=async(id,userId)=>{

    const data=await prisma.todo.delete({
        where:{
            id
        }
    })

    return data

}