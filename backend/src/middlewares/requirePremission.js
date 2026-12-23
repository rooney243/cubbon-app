export const requirePremission=(premission)=>{

    return (req,res,next)=>{
        const premissions=req.user.premissions || []

        if(!premissions.includes(premission))
        {
             return res.status(403).json({
        message: "You don't have permission",
      });
        }

        next()
    }

}