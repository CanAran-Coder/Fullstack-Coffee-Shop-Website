import coffesTable from "../../models/coffesModel.js"
import chocolatesTable from "../../models/chocolatesModel.js"
import dessertsTable from "../../models/dessertsModel.js"


export default async (req, res, next) => {
    
    if (req.body.table == "Coffes") {
        const response = await coffesTable.findOne({
            where: {
                id: req.body.id
            }
        })
        response.name = req.body.name
        response.price = req.body.price
        response.image = req.body.image.split("C:\\fakepath\\")[1].split(".")[0]
        response.description = req.body.description
        await response.save()
        res.json(await coffesTable.findAll())
    }
    else if (req.body.table == "Chocolates") {
        const response = await chocolatesTable.findOne({
            where: {
                id: req.body.id
            }
        })
        response.name = req.body.name
        response.price = req.body.price
        response.image = req.body.image.split("C:\\fakepath\\")[1].split(".")[0]
        response.description = req.body.description
        await response.save()
        res.json(await chocolatesTable.findAll())

    }
    else if (req.body.table == "Desserts") {
        const response = await dessertsTable.findOne({
            where: {
                id: req.body.id
            }
        })
        response.name = req.body.name
        response.price = req.body.price
        response.image = req.body.image.split("C:\\fakepath\\")[1].split(".")[0]
        response.description = req.body.description
        await response.save()
        res.json(await dessertsTable.findAll())

    }

}