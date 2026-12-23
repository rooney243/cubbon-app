import { checkRecord, getTeam } from "../services/team.service.js";
import { getUser } from "../services/user.service.js";

export const checkTeamAccess= async(req,res,next)=>{

    
    const userId=req.user.id
    const recordId=req.params.recordId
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


        const team=await getTeam(userId)
            
            if(!team)
            {
                    return res.status(403).json({message:'this user has no team'})
            }


            const recordAccess=await checkRecord(team.id,recordId)

            if(!recordAccess)
            {
                return res.status(404).json({message:'this team has no access'})
                        }

            next();

    }
    catch(error){
    return res.status(500).json({
        message:'Internal Server Error'
    })
    }

    
}