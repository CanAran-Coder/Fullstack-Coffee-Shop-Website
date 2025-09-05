import bcrypt from "bcrypt"
import usersTable from "../models/usersModel.js"

let user;
export default async (req,res,next)=>{
    const {email,password}= req.body 
    const data = await usersTable.findOne({where:{
        email,
        password
    }})

    if(!data){
        user = await usersTable.create({email:email,password:await bcrypt.hash(password,10)})
    }
    res.json(user)

}