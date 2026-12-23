import { getRecentRecords, getRecordsCount } from "./record.service.js"
import { getTablesCount } from "./table.service.js"
import { getTeamCount } from "./team.service.js"
import { getActiveUsersCount } from "./user.service.js"


export const getDashboard=async()=>{

    const [ tablesCount, recordsCount,usersActiveCount, teamsCount,recentRecords]=await Promise.all([
        getTablesCount(),
        getRecordsCount(),
        getActiveUsersCount(),
        getTeamCount(),
        getRecentRecords()
    ])


    return {tablesCount, recordsCount,usersActiveCount, teamsCount ,recentRecords}
}