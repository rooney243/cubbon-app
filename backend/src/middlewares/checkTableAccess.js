import {  getTableById } from "../services/table.service.js"
import { getTeam } from "../services/team.service.js"
import { getUser } from "../services/user.service.js"

export const checkTableAccess=async(req,res,next)=>{

    const tableId=req.params.tableId
    const userId=req.user.id

    // check if admin 
try{
    
   const user=await getUser(userId)
    
   if(!user)
   {
            return res.status(401).json({message:"there is no user found!"})

   }
   
    if(user.role==='admin')
    {
        next()   
        return
    }


    const team = await getTeam(userId)

    if(!team)
    {
        return res.status(404).json({message:"there is no team found!"})
    }

    const table = await getTableById(tableId) 

    if(!table)
    {
        return res.status(404).json({message:"there is no table found!"})
    }

    if(!table.isActive || table.id!==team.tableId)
    {
        return res.status(403).json({message:"this table is not available!"})
    }

    next()

}
catch(error){
    
    return res.status(500).json({message:'Internal Server Error'})
    }
}