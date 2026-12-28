import { prisma } from "../config/prisma.js"

export const getColumnByTableId=async(columnId,tableId)=>{
const column = await prisma.column.findFirst({
        where:{
            tableId,
            id:columnId
        }
    })
    
    return column
}


export const getColumn=async(columnId)=>{
const column = await prisma.column.findFirst({
        where:{
            id:columnId
        }
    })
    
    return column

}
export const addColumn=async(data)=>{

    const {tableId, description,isRequired ,type,visibility,name,}=data

    const position=await getColumnPosition(tableId)

    const column=await prisma.column.create({
        data:{
            name,
            description,
            isRequired,
            visibility,
            position,
            type,
            table:{
                connect:{
                    id:tableId
                }
            }
        },
    })

    return column
}

export const getColumnPosition = async (tableId) => {
  const { _max } = await prisma.column.aggregate({
    where: { tableId },
    _max: { position: true },
  });

  return (_max.position ?? -1) + 1;
};


export const updateColumn=async(data)=>{
        const {columnId,...updatedData}=data

        const updatedColumn =await prisma.column.update({
            where:{
                id:columnId
            },
            data:{
                ...updatedData
            }

        })

        return updatedColumn
}

export const deleteColumn=async(columnId)=>{

    const deleteColumn=await prisma.column.delete({
        where:{
            id:columnId
        }
    })

    return deleteColumn
}

export const getColumnMappings=async(sourceId)=>{
const columns=await prisma.columnValueMapping.findMany({
    where:{sourceColumnId: sourceId}
})

return columns
}

export const addColumnMapping = async (sourceId, targetId) => {

    if (sourceId === targetId) {
        throw new Error('Cannot map a column to itself')
    }

    const checkSource = await getColumn(sourceId)
    const checkTarget = await getColumn(targetId)

    if (!checkSource || !checkTarget) {
        throw new Error('Column not found')
    }

    if (checkSource.tableId !== checkTarget.tableId) {
        throw new Error('Columns must belong to the same table')
    }

    const create = await prisma.columnValueMapping.create({
        data: {
            sourceColumn: {
                connect: {
                    id: sourceId
                }
            },
            targetColumn: {
                connect: {
                    id: targetId
                }
            }
        }
    })

    return create
}

export const deleteColumnMapping=async(sourceId,targetId)=>{

const remove=await prisma.columnValueMapping.delete({
    where:{
        sourceColumnId_targetColumnId:{
            sourceColumnId:sourceId,
            targetColumnId:targetId
        }
        
    }
})
return remove
}

