import { getActiveTables } from "../services/table.service.js"
import { addTeam, addUserToTeam, deleteTeam, getAllTeams, getTeam, getTeamById, removeUserFromTeam, updateTeam, updateTeamTable } from "../services/team.service.js"

export const getAllTeamsController=async(req,res)=>{

try{

    const teams=await getAllTeams()
  
    return res.status(200).json({message:"get Teams Successfully",teams})
}catch(error)
{
return res.status(500).json({message:"Internal Server Error"})
}
}

export const getTeamController=async(req,res)=>{
    const {userId}=req.params
    try{

        const team=await getTeam(userId)
      if (!team) {
    return res.status(404).json({ message: "Team not found" })
}
    return res.status(200).json({message:"get Team Successfully",team})


    }catch(error)
    {
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export const addTeamController=async(req,res)=>{
    const {name , code}=req.body
    try{

        const team=await addTeam({name , code})

            return res.status(201).json({message:"create Team Successfully",team})


}catch(error)
{
    if(error.code==='P2002')
    {
     return res.status(409).json({message:"Team code already exists"})
      
    }
        return res.status(500).json({message:"Internal Server Error"})

}
}
export const updateTeamController=async(req,res)=>{
    const teamData=req.body
    const {teamId}=req.params
    try{
        const newTeam=await updateTeam({...teamData,teamId})

                    return res.status(200).json({message:"update Team Successfully",team:newTeam})

    }catch(error)
    {
        if(error.code==='P2002')
    {
     return res.status(409).json({message: "Team code already exists"})
      
    }
        if (error.code === 'P2025') {
    return res.status(404).json({
        message: 'Record not found'
    })
}
                return res.status(500).json({message:"Internal Server Error"})
    }
}
export const deleteTeamController=async(req,res)=>{
    const {teamId}=req.params
    try{

        await deleteTeam(teamId)

        return res.status(200).json({message:"delete Team Successfully"})
    

    }catch(error){
        if (error.code === 'P2025') {
    return res.status(404).json({
        message: 'Record not found'
    })
}
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export const addUserToTeamController=async(req,res)=>{
    const {userId,teamId}=req.params
    try{
       await addUserToTeam(userId,teamId)

       return res.status(200).json({message:"moved Team Successfully"})

    }
    catch(error){
         if(error.code==='P2003')
    {
  return res.status(400).json({
        message: 'Invalid team ID'
    })      
    }
        if (error.code === 'P2025') {
    return res.status(404).json({
        message: 'Record not found'
    })
}
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export const removeUserFromTeamController=async(req,res)=>{
    const {userId}=req.params
    try{
       await removeUserFromTeam(userId)

       return res.status(200).json({message:"removed Team Successfully"})

    }
    catch(error){
        if (error.code === 'P2025') {
    return res.status(404).json({
        message: 'User not found'
    })
}
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export const getTeamByIdController=async(req,res)=>{
    const {teamId}=req.params
    try{
        const team=await getTeamById(teamId)
        const tables=await getActiveTables()
        return res.status(200).json({message:"get Team Successfully",team:{...team,tables}})

    }
    catch(error)
    {
         if (error.code === "P2025") {
      return res.status(404).json({
        message: "Team not found",
      })
    }
                return res.status(500).json({message:"Internal Server Error"})

    }
}


export const updateTeamTableController = async (req, res) => {
  const { teamId } = req.params
  const { tableId } = req.body

  try {
    const team = await updateTeamTable(teamId, tableId)

    return res.status(200).json({
      message: "Team table updated successfully",
      team,
    })
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Team or table not found",
      })
    }

    return res.status(500).json({
      message: "Internal Server Error",
    })
  }
}