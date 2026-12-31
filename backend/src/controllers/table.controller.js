import {  addTable,  assignTeamsToTable, deleteTableById, getMyTable, getTableAssignmentDataService, getTableById, getTables, updateTableById } from "../services/table.service.js"
import { getTeam } from "../services/team.service.js"

export const getTablesController=async(req,res)=>{

try{
const tables=await getTables()

res.status(200).json(tables)

}catch(error){
res.status(500).json({message:"Internal Server Error"})
}
}

export const getActiveTablesController=async(req,res)=>{
    try{

        const tables=await getActiveTables()
    }catch(err)
    {
res.status(500).json({message:"Internal Server Error"})
    }
}

export const getTableByIdController=async(req,res)=>{

        const tableId=req.params.tableId
    try{
        const table=await getTableById(tableId)
        
        if(!table)
        {
            return res.status(404).json({message:"no table is found"})
        }


        res.status(200).json(table)
    }
    catch(error){
        res.status(500).json({message:"Internal Server Error"})
    }

}

export const addTableController=async(req,res)=>{

   const {name , description}=req.body
    try{

        const newTable=await addTable({name , description}) 
      

        return res.status(201).json({message:"table is created", table:newTable})

    }catch(error)
    {
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export const deleteTableByIdController=async(req,res)=>{

const {tableId}=req.params
try{

    await deleteTableById(tableId)


    return res.status(200).json({message:'the table is deleted'})

}catch(error){
 if(error.code === 'P2025') {
        return res.status(404).json({message: "Table not found"})
    }

    return res.status(500).json({message: "Internal Server Error"})}

}

export const updateTableController=async(req,res)=>{

    const {tableId}=req.params
    const {name , description , isActive}=req.body

    try{

        await updateTableById({tableId , name , description , isActive})

        return res.status(200).json({message:"table is updated"})
    }catch(error)
    {
         if(error.code === 'P2025') {
        return res.status(404).json({message: "Table not found"})
    }
            return res.status(500).json({message: "Internal Server Error"})
    }



}


export const getMyTableController=async(req,res)=>{

    const userId=req.user.id

    try{    
    const team=await getTeam(userId)
    if(!team)
    {
          return res.status(404).json({
                message: "Team not found"
            })
    }
        const myTable=await getMyTable(team.id)
        if (!myTable) {
        
            return res.status(404).json({
                message: "No active table found"
            })
        }

                return res.status(200).json({ myTable })
}catch(error){
        return res.status(500).json({message:"Internal Server Error"})

}

}

export const assignTeamsToTableController = async (req, res) => {
  const { tableId } = req.params
  const { teamIds } = req.body

  try {
    const updatedTeams = await assignTeamsToTable(teamIds, tableId)

    return res.status(200).json({
      message: "Teams assigned to table successfully",
      data: updatedTeams
    })

  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({
        message: "Team or table not found"
      })
    }

    if (err.code === "P2003") {
      return res.status(404).json({
        message: "Invalid team or table reference"
      })
    }

    return res.status(500).json({
      message: "Internal Server Error"
    })
  }
}


export const getTableAssignmentDataController=async(req,res)=>{
    try{

        const data=await getTableAssignmentDataService()

      return res.status(200).json({
            message: 'Table assignment data fetched successfully',
            data
        })

    }catch(err)
    {
                    return res.status(500).json({message:"Internal Server Error"})

    }
}