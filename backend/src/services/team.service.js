import { prisma } from "../config/prisma.js"

export const getTeam=async(userId)=>{

    const team=await prisma.team.findFirst({
        where:{
            users:{

                some:{
                    id:userId
                }
            }
        }
    })

   return team
}


export const getAllTeams=async()=>{

    const teams=  await prisma.team.findMany()

    return teams

}

export const deleteTeam=async(teamId)=>{

    const team=await prisma.team.delete({
        where:{
            id:teamId
        }
    })

    return team

}

export const addTeam=async(teamData)=>{

    const{name,code}=teamData

    const team=await prisma.team.create({
        data:{
            name,
            code,           
        }

    })
    return team
}

export const updateTeam=async(teamData)=>{

    const{teamId,...updatedData}=teamData

    const team=await prisma.team.update({
        data:{
            ...updatedData           
        },
        where:{
            id:teamId
        }

    })

    return team
}

export const addUserToTeam=async(userId,newTeamId)=>{

const team =await prisma.user.update({
    data:{
        teamId:newTeamId
    },
    where:{
        id:userId
    }
})
return team
}

export const removeUserFromTeam=async(userId)=>{

const team=await prisma.user.update({
    where:{
        id:userId,
        
    },
    data:{
     teamId:null 
    }
})
return team
}

export const checkRecord=async(teamId,recordId)=>{

    const record=await prisma.record.findFirst({
        where:{
            id:recordId,
            team:{
                id:teamId
            }
        }
    })

    return record
}

export const getTeamCount=async()=>{
    return await prisma.team.count()
}
