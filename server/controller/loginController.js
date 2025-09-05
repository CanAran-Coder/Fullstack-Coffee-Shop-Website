import path from "path"
import dotenv from "dotenv"
dotenv.config(path.resolve(),".env")
import bcrypt from "bcrypt"
import usersTable from "../models/usersModel.js"
import jwt from "jsonwebtoken"

export default async(req,res,next)=>{
    const {email,password} = req.body
    const response = await usersTable.findOne({where:{
        email:email
    }})

    if(response && bcrypt.compare(password,response.password)){
        const token = jwt.sign({email,role:"user"},process.env.JWT_KEY,{expiresIn:"1h"})
        res.json([token])
    }
    else{
        res.json(null)
    }


}