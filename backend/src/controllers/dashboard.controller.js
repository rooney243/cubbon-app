import { getDashboard } from "../services/dashboard.service.js"

export const getDashboardController=async(req,res)=>{


try{

const {tablesCount, recordsCount,usersActiveCount, teamsCount ,recentRecords}=await getDashboard()

const data={
    cards:{
        tablesCount, 
        recordsCount,
        usersActiveCount, 
        teamsCount
    },
    recentRecords
}

return res.status(200).json({data})

}catch(error){

return res.status(500).json({message:"Internal Server Error"})

}

}