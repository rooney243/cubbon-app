import { prisma } from "../config/prisma.js"

export const getTableById=async(tableId)=>{

   const table =await prisma.table.findFirst({
    where:{
        id:tableId
    },
    include:{
        columns:true,
        records:{
            include:{
                recordValues:true
            }
        }
        
    }
   })

   return table
   
}

export const getTables=async()=>{
    
    const tables =await prisma.table.findMany()
    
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
    const table=await prisma.table.findFirst({
        where:{
            isActive:true,
            teams:{
                some:{
                    id:teamId
                }
            }
        },
        include:{
            columns:{
                where:{
                    visibility:true
                }
            },
            records:{
                where:{
                    teamId
                },
                include:{
                    recordValues:{
                        where:{
                            column:{
                                visibility:true
                            }
                        }
                    }
                }

            }
        }
    })
    return table
}


export const getTablesCount=async()=>{
   
return await prisma.table.count();

}
