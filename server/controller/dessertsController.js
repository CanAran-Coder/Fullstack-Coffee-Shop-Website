import dessertsTable from "../models/dessertsModel.js"
import getFullImagePath from "../functions/getFullImagePath.js";
export default async (req,res,next)=>{
    const data = await dessertsTable.findAll();
    const updatedData = data.map((item)=>{
        item.dataValues.image = getFullImagePath(item.dataValues.image)
        return item
    })
    res.json(updatedData)
};