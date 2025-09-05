import aboutUsModel from "../models/aboutUsModel.js"
export default async (req,res,next)=>{
    const data = await aboutUsModel.findOne()
    res.json(data)
};