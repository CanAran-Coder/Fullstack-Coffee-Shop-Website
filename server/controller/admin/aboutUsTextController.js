import aboutUsTable from "../../models/aboutUsModel.js"

export default async(req,res,next)=>{
    res.json(await aboutUsTable.findOne())

}