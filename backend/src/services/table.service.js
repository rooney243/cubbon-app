import { prisma } from "../config/prisma.js"

export const getTableById=async(tableId)=>{

   const table =await prisma.table.findFirst({
    where:{
       id:tableId 
    },
    select:{
        _count: {
  select: {
    teams: true,
    records: true,
    columns: true,
  }
},
        id:true,
        name:true,        
        columns:{
            orderBy: {
                    position: "asc"
                },
            select:{
                id:true,
                description:true,
                position:true,
                visibility:true,
                name:true,
                type:true,
            },
        },
        records:{
            select:{
                id:true,
                team:{
                    select:{
                        id:true,
                        name:true,
                        code:true
                    }
                },
                recordValues:{
                    select:{
                        id:true,
                        value:true,
                        columnId:true,
                        recordId:true

                    },
                }
            },
            orderBy: {
  createdAt: "desc"
}
        }
        
    }
   })

   return table
   
}

export const getTables=async()=>{
    
    const tables =await prisma.table.findMany({
        select:{
            _count:{
                select:{
                    records:true,
                }
            },
            name:true,
            id:true,
            description:true,
            isActive:true,
            createdAt:true,
            updatedAt:true,
        }
    })
    
    return tables
}


export const addTable=async(data)=>{

    const{name,description}=data

    const table=await prisma.table.create({
        data:{
            name,
            description,
        }
    })

    return table
    
}

export const deleteTableById=async(tableId)=>{

    const table =await prisma.table.delete({
        where:{
            id:tableId
        }
    })

    return table

}

export const updateTableById=async(data)=>{

    const{tableId,...updatedData}=data

    const updatedTable=await prisma.table.update({
        data:{
            ...updatedData
        },
        where:{
           id:tableId
        }
    })
    return updatedTable
}


export const getMyTable=async(teamId)=>{
  
     const table =await prisma.table.findFirst({
    where:{
        isActive:true,
        teams:{
            some:{
                id:teamId
            }
        }
    },
    select:{
        id:true,
        name:true,
        columns:{
            orderBy: {
                    position: "asc"
                },
            select:{
                id:true,
                description:true,
                name:true,
                type:true,
                
            },
             where:{
                        visibility:true
                    }
        },
        records:{
            select:{
                id:true,
                teamId:true,
                recordValues:{
                    select:{
                        id:true,
                        value:true,
                        columnId:true,
                        recordId:true

                    },
                    where:{
                        column:{
                            visibility:true
                        }
                    }
                }
            },
            where:{
                teamId,

            },
            orderBy: {
  createdAt: "desc"
}
        }
        
    }
   })

   return table
}


export const getTablesCount=async()=>{
   
return await prisma.table.count();

}



export const assignTeamsToTable = async (teamIds, newTableId) => {
  return await prisma.team.updateMany({
    where: {
      id: {
        in: teamIds
      }
    },
    data: {
      tableId: newTableId
    }
  })
}

export const getTableAssignmentDataService = async () => {
    const [tables, teams] = await Promise.all([
        prisma.table.findMany({
            where: {
                isActive: true,
            }
        }),
        prisma.team.findMany({
            where: {
                users: {
                    some: {}
                }
            },
            include:{
                table:true,
            }
        })
    ])

    return { tables, teams }
}

export const getActiveTables=async()=>{

return prisma.table.findMany({
    where:{
        isActive:true
    },
    select:{
        id:true,
        name:true,
        
    }
})

}