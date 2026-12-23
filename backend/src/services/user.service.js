import { prisma } from "../config/prisma.js"

export const getUser=async(userId)=>{

    const user=await prisma.user.findFirst({
        where:{
            id:userId
        }
    })

    return user
}