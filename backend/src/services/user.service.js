import { auth } from "../config/auth.js"
import { prisma } from "../config/prisma.js"

export const getUser=async(userId)=>{

    const user=await prisma.user.findFirst({
        where:{
            id:userId
        }
    })

    return user
}


export const getActiveUsersCount=async()=>{
   
return await prisma.user.count({
    where:{
        banned:false
    }
});

}

export const getAllActiveUsers=async()=>{
 return prisma.user.findMany({
  where:{
    banned:false,
    teamId:null,
    role:'user'
  },
  select:{
    id:true,
    email:true,
    name:true,
    image:true,
  }
 }) 
}

export const getAllUsers=async(page,limit,name,team)=>{
console.log(team);


return await prisma.user.findMany({
    take:limit,
    skip: (page - 1) * limit,
   where: {
  name: {
    startsWith: name,
    mode: 'insensitive',
  },
  ...(team && {
    team: {
      code: team ,
    },
  }),
},
    orderBy:{
        name:"desc"
    },
select:{
    id:true,
    email:true,
    emailVerified:true,
    banned:true,
    banReason:true,
    banExpires:true,
    name:true,
    image:true,
    role:true,
    teamId:true,
    team:{
        select:{
            id:true,
            name:true,
            code:true,
        }
    },


}    
})

 
}


export const getUsersCount = async (name) => {
  return await prisma.user.count({
    where: {
      name: {
        startsWith: name,
        mode: "insensitive",
      },
    },
  })
}


export const getUserById=async(userId)=>{

    return await prisma.user.findFirst({
        where:{
            id:userId
        },
        select:{
            id:true,
            name:true,
            email:true,
            role:true,
            image:true,
            banned:true,
            banExpires:true,
            banReason:true,
            emailVerified:true,
            createdAt:true,
            team:{
                select:{
                    code:true,
                    id:true,
                    name:true, 
                }
            }
        }
    })
}

export const banUser = async ({ userId, headers }) => {
  await auth.api.banUser({
    body: { userId },
    headers,
  });
};

export const unbanUser = async ({ userId, headers }) => {
  await auth.api.unbanUser({
    body: { userId },
    headers,
  });
};

export const changeRole = async ({ userId, role, headers }) => {
  await auth.api.setRole({
    body: {
      userId,
      role,
    },
    headers,
  });
};