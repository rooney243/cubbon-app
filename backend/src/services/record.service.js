import { prisma } from "../config/prisma.js"

export const getRecords=async(tableId)=>{
    const records=await prisma.record.findMany({
        where:{
            tableId,
        },
        include:{
            recordValues:true
        }
    })
    return records
}
export const getTeamRecords=async(tableId,teamId)=>{
    const records=await prisma.record.findMany({
        where:{
            tableId,
            teamId
        },
        include:{
            recordValues:true
        }
    })
    return records
}
export const addRecord=async(data)=>{
  const { tableId, teamId, values } = data

    if (!Array.isArray(values) || values.length === 0) {
        throw new Error("values must be a non-empty array")
    }

    const columnIds = values.map(item => item.columnId)

    if (new Set(columnIds).size !== columnIds.length) {
        throw new Error("Duplicate columnId")
    }

    const columns = await prisma.column.findMany({
        where: {
            id: { in: columnIds },
            tableId
        }
    })

    if (columns.length !== columnIds.length) {
        throw new Error("Some columns do not belong to this table")
    }

    const record=await prisma.record.create({
        data:{
            recordValues:{
                create:[...values]
            },
            team:{
                connect:{
                    id:teamId
                }
            },
            table:{
                connect:{
                    id:tableId
                }
            }
        }
    })

    return record
}

export const updateRecord=async(data)=>{

    const {recordId,columnId,value}=data

    const record=await prisma.recordValue.update({
        data:{
            value
        },where:{
            recordId_columnId:{         
            columnId,
            recordId}
        }
    })

    return record
}

export const deleteRecord=async (recordId)=>{

const record=await prisma.record.delete({
    where:{
        id:recordId
    }
})

return record

}

export const getRecordById = async(recordId)=>{

const record=await prisma.record.findFirst({
    where:{
        id:recordId
    }
})

return record
}

export const getRecordByTableId =async(recordId,tableId)=>{

    const record = await prisma.record.findFirst({
        where:{
            tableId,
            id:recordId
        }
    })
    
    return record
}

export const getRecordsCount=async()=>{
    
    return await prisma.record.count()
}

export const getRecentRecords=async()=>{
return prisma.record.findMany({
take:3,
orderBy:{
    createdAt:'desc'
}

})
}