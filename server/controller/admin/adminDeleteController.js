import coffesTable from "../../models/coffesModel.js"
import chocolatesTable from "../../models/chocolatesModel.js"
import dessertsTable from "../../models/dessertsModel.js"




export default async (req,res,next)=>{
    
    const {table,name} = req.body
    if(table=="Coffes"){
        const product = await coffesTable.destroy({where:{name:name}})
        res.json( await coffesTable.findAll())
        
    }
    else if(table=="Chocolates"){
        const product = await chocolatesTable.destroy({where:{name:name}})
        res.json(await chocolatesTable.findAll())
    }
    else if(table == "Desserts"){
        const product = await dessertsTable.destroy({where:{name:name}})
        res.json(await dessertsTable.findAll())
    }

}