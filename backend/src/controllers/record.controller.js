import {  addRecord, deleteRecord, getRecords, getTeamRecords, updateRecord } from "../services/record.service.js"
import { getTeam } from "../services/team.service.js"


export const addRecordController=async(req,res)=>{
    const { tableId }=req.params
    const {values}=req.body
    const user=req.user
    
    try{

    const team=await getTeam(user.id)
    
    if (!team && user.role !== 'admin') {
        return res.status(403).json({
            message: 'You are not assigned to a team'
        });
        }
        const record =await addRecord({tableId, teamId:team?.id , values})

        return res.status(201).json({message:'record created successfully'})
    }catch(error){
        
            return res.status(500).json({message:"Internal Server Error"})

    }
}

export const getRecordsController=async(req,res)=>{

    const{tableId}=req.params
    const user=req.user
try{

    if (req.user.role==='admin')
    {
        const records=await getRecords(tableId)

            return res.status(200).json({records})

    }
    const team=await getTeam(user.id)
    if(!team)
    {
        return res.status(404).json({message:"no team is found"})
    }

    const records=await getTeamRecords(tableId,team.id)


    return res.status(200).json({records})


}catch(error){

   
    return res.status(500).json({message:"Internal Server Error"})

}


}

export const updateRecordController=async(req,res)=>{

    const {value}=req.body
    const {recordId,columnId}=req.params

    try{
        await updateRecord({recordId , columnId,value})

        return res.status(200).json({message:"record is updated"})
    }
    catch(error){
         if(error.code === 'P2025') {
            return res.status(404).json({message: "records not found"})
        }
            return res.status(500).json({message:"Internal Server Error"})

        }
}

export const deleteRecordController=async(req,res)=>{
    
    const {recordId}=req.params

    try{

        await deleteRecord(recordId)

        return res.status(200).json({message:"record is deleted successfuly"})

    }catch(error){
         if(error.code === 'P2025') {
            return res.status(404).json({message: "records not found"})
        }
        return res.status(500).json({message:"Internal Server Error"})
    }

}

