import { addColumn, addColumnMapping, deleteColumn, deleteColumnMapping, getColumnMappings, updateColumn } from "../services/column.service.js"

export const addColumnController=async(req,res)=>{

    const {name,description}=req.body
    const {tableId}=req.params
    try{

    await addColumn({name,description,tableId})

    return res.status(201).json({message:"column created sucessfuly"})

}catch(error){
    if(error.code==='P2002')
    {
     return res.status(409).json({message:"Conflict"})
      
    }
    return res.status(500).json({message:"Internal Server Error"})

}

}


export const updateColumnController=async(req,res)=>{

    const {description,name,visibility}=req.body
    const {columnId}=req.params
    try{

        await updateColumn({description,name,visibility,columnId})

        return res.status(200).json({message:"column updated succesfully"})

    }catch(error)
    {
          if(error.code === 'P2025') {
            return res.status(404).json({message: "column mapping not found"})
        }
         return res.status(500).json({message:"Internal Server Error"})
   
    }

}

export const deleteColumnController=async(req,res)=>{

        const {columnId}=req.params

        try{
            await deleteColumn(columnId)
        return res.status(200).json({message:"column deleted succesfully"})


        }catch(error)
        {
             if(error.code === 'P2025') {
            return res.status(404).json({message: "column not found"})
        }
                 return res.status(500).json({message:"Internal Server Error"})


        }


}

export const addColumnMappingController=async(req,res)=>{
    
    const{sourceId,targetId}=req.params

    try{

        await addColumnMapping(sourceId,targetId)
    return res.status(201).json({message:"column mapping created sucessfuly"})

    }   

    catch(error){

    if(error.code==='P2002'){
     return res.status(409).json({message:"Conflict"})
      
    }
         return res.status(500).json({message:"Internal Server Error"})
} 
}
export const deleteColumnMappingController=async(req,res)=>{
    
    const{sourceId,targetId}=req.params

    try{

       await deleteColumnMapping(sourceId,targetId)
    return res.status(200).json({message:"column mapping deleted sucessfuly"})

    }   

    catch(error){
         if(error.code === 'P2025') {
            return res.status(404).json({message: "column not found"})
        }
         return res.status(500).json({message:"Internal Server Error"})
} 
}
export const getColumnMappingsController=async(req,res)=>{
    
    const{sourceId}=req.params

    try{

        const mappings=await getColumnMappings(sourceId)
    return res.status(200).json({
    mappings
})
    }   

    catch(error){

    if(error.code==='P2002'){
     return res.status(409).json({message:"Conflict"})
      
    }
         return res.status(500).json({message:"Internal Server Error"})
} 
}

// export const getMappedColumnValuesController