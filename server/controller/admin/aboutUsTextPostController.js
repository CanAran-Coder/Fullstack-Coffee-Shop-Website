import aboutUsTable from "../../models/aboutUsModel.js"


export default async(req,res,next)=>{
    const response = await aboutUsTable.findOne()
    response.text = req.body.aboutUsText
    await response.save()
    res.json(req.body.aboutUsText)
}