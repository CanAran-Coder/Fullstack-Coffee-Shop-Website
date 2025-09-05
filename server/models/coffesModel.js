import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"


const coffesTable = sequelize.define("Coffe",{
    name:DataTypes.STRING,
    description:DataTypes.STRING,
    image:DataTypes.STRING,
    price:DataTypes.DECIMAL
},{timestamps:false})



async function syncTable(){
    try{
        await coffesTable.sync()
        console.log("Coffes Table Connected!")
    }
    catch{
        console.log("Coffes Table Couldn't Connect!")
    }
}

syncTable();


export default coffesTable;