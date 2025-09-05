import tableCoffes from "../../models/coffesModel.js"
import tableChocolate from "../../models/chocolatesModel.js"
import tableDessert from "../../models/dessertsModel.js"


export default async (req,res,next)=>{
    const newImage = req.body.image
    const imageName = newImage.split("C:\\fakepath\\")[1].split(".")[0]
    if(req.body.table == "Coffes"){

        const response = await tableCoffes.create({name:req.body.name,price:req.body.price,description:req.body.description,image:imageName})
        res.json(await tableCoffes.findAll())
    }else if(req.body.table == "Chocolates"){
        const response =await tableChocolate.create({name:req.body.name,price:req.body.price,description:req.body.description,image:imageName})
        res.json(await tableChocolate.findAll())
    }else if(req.body.table == "Desserts"){
        const response = await tableDessert.create({name:req.body.name,price:req.body.price,description:req.body.description,image:imageName})
        res.json(await tableDessert.findAll())
    }
}