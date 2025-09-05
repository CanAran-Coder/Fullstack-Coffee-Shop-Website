import dotenv from "dotenv"
import path from "path"
dotenv.config({path:path.join(path.resolve(),".env")})
import jwt from "jsonwebtoken"

export default (req,res,next)=>{
    const {jwtToken} = req.body
    try{
        const decoded = jwt.verify(jwtToken,process.env.JWT_KEY)
        res.json({resEmail:decoded.email,resRole:decoded.role,resMessage:"Key Working",resUsername:decoded.username})

    }
    catch(err){
        if(err.name == "TokenExpiredError" ||"JsonWebTokenError"){
            res.json({message:"TokenExpired"})
        }
        
    }
}