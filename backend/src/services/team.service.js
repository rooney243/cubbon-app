import { prisma } from "../config/prisma.js"

export const getTeamById=async(teamId)=>{
    return await prisma.team.findFirst({
        where:{
            id:teamId
        },
        select:{
            id:true,
            name:true,
            code:true,
            createdAt:true,
            _count:{
                select:{
                    users:true,
                    records:true,
                }
            },
            users:{
                select:{
                    id:true,
                    image:true,
                    name:true,
                    banned:true,
                    banExpires:true,
                    banReason:true,
                    role:true,
                    email:true,
                }
            },
            table:{
                select:{
                    id:true,
                    name:true,
                    
                }
            }
        }
    })
}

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

    const teams=  await prisma.team.findMany({
        select:{
            id:true,
            name:true,
            _count:{
                select:{
                    users:true,
                },
            },
            code:true,
           users:{
            select:{
                image:true,
                name:true,
                id:true
            }
           } 

        }
    })

    return teams

}

export const getTeamsForFilter = async () => {
  return await prisma.team.findMany({
    select: {
      id: true,
      name: true,
      code: true,
    },
  })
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



export const updateTeamTable = async (teamId, tableId) => {
  return await prisma.team.update({
    where: { id: teamId },
    data: {
      tableId,
    },
    select: {
      id: true,
      tableId: true,
      table: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  })
}