import sequelize from "../database/db.js"
import { DataTypes } from "sequelize"


const dessertsTable = sequelize.define("Dessert",{
    name:DataTypes.STRING,
    description:DataTypes.STRING,
    image:DataTypes.STRING,
    price:DataTypes.DECIMAL
},{timestamps:false})



async function syncTable(){
    try{
        await dessertsTable.sync()
        console.log("Desserts Table Connected!")
    }
    catch{
        console.log("Desserts Table Couldn't Connect!")
    }
}

syncTable();


export default dessertsTable;