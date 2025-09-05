import chocolatesTable from "../models/chocolatesModel.js"
import getFullImagePath from "../functions/getFullImagePath.js"

export default async (req,res,next)=>{
    const data = await chocolatesTable.findAll();
    const updatedData = data.map((item)=>{
        item.dataValues.image = getFullImagePath(item.dataValues.image)
        return item
    })
    res.json(updatedData)
}   