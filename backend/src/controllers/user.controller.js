import { getTeamsForFilter } from "../services/team.service.js"
import {
  banUser,
  changeRole,
  getAllActiveUsers,
  getAllUsers,
  getUserById,
  getUsersCount,
  unbanUser,
} from "../services/user.service.js"
import { fromNodeHeaders } from "better-auth/node"

export const getAllUsersController = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10))
    const name = String(req.query.name || "")
    const team=String(req.query.team || "")
    const [users, teams, totalUsers] = await Promise.all([
      getAllUsers(page, limit, name,team),
      getTeamsForFilter(),
      getUsersCount(name),
    ])


    const totalPages = Math.ceil(totalUsers / limit)

    return res.status(200).json({
      message: "Users fetched successfully",
      data: {
        users,
        teams,
        pagination: {
          page,
          limit,
          totalUsers,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      },
    })
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error",
    })
  }
}

export const getUserByIdController=async(req,res)=>{
const {userId}=req.params
    try{
        const user=await getUserById(userId)
        
        
        return res.status(200).json({
      message: "get user successd",
      user
    })
}catch(err)
{
 return res.status(500).json({
      message: "Internal Server Error",
    })
}
}


export const updateUserRoleController = async (req, res) => {
  const { role } = req.body;
  const { userId } = req.params;

  try {
    await changeRole({
      userId,
      role,
      headers: fromNodeHeaders(req.headers),
    });

    return res.status(200).json({
      message: "User role updated successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const banUserController = async (req, res) => {
  const { userId } = req.params;

  try {
    await banUser({
      userId,
      headers: fromNodeHeaders(req.headers),
    });

    return res.status(200).json({
      message: "User banned successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const unbanUserController = async (req, res) => {
  const { userId } = req.params;

  try {
    await unbanUser({
      userId,
      headers: fromNodeHeaders(req.headers),
    });

    return res.status(200).json({
      message: "User unbanned successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


export const getAllActiveUsersController=async(req,res)=>{

const{excludeTeamId}=req.query
  try{

    const users=await getAllActiveUsers()

    return res.status(200).json({message:'get users successed' , users})
  }catch(error)
  {

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}