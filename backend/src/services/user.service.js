import { prisma } from "../config/prisma"

export const getUser=async(userId)=>{

    const user=await prisma.user.findFirst({
        where:{
            id:userId
        }
    })

    return user
}