import adminTable from "../../models/adminModel.js"
import jwt from "jsonwebtoken"



export default async (req,res,next)=>{
    const response = await adminTable.findOne({where:{
        username:req.body.username,
        password:req.body.password
    }})

    if(response){
        const  token = jwt.sign({username:req.body.username,role:"admin"},process.env.JWT_KEY,{expiresIn:"24h"})
        res.json({token:token,role:"admin"})
    }else{
        res.json({message:"User Not Found!"})
    }
    
}
