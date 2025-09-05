import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"

const chocolatesTable = sequelize.define("Chocolate",{
    name:DataTypes.STRING,
    description:DataTypes.STRING,
    image:DataTypes.STRING,
    price:DataTypes.DECIMAL
},{timestamps:false})



async function syncTable(){
    try{
        await chocolatesTable.sync()
        console.log("Chocolates Table Connected!")
    }
    catch{
        console.log("Chocolates Table Couldn't Connect!")
    }
}

syncTable();


export default chocolatesTable;