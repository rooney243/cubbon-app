import { getColumnByTableId } from "../services/column.service.js"

export const checkColumnTableAccess=async(req,res,next)=>{

const {columnId , tableId}=req.params

try{


const isTableHasTheColumn=await getColumnByTableId(columnId , tableId)

if(!isTableHasTheColumn)
{
     return res.status(404).json({
        message:'Column not found in this table'
    }) 
}

next()

}
  catch(error){
       
            return res.status(500).json({message:"Internal Server Error"})

        }
}