import {  getRecordByTableId } from "../services/record.service.js"

export const checkRecordTableAccess=async(req,res,next)=>{

const {recordId , tableId}=req.params

try{


const isTableHasTheRecord=await getRecordByTableId(recordId , tableId)

if(!isTableHasTheRecord)
{
     return res.status(404).json({
        message:'Record not found in this table'
    }) 
}

next()

}
  catch(error){
       
            return res.status(500).json({message:"Internal Server Error"})

        }
}