import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"


const aboutUsTable = sequelize.define("aboutUs",{
    text:DataTypes.TEXT

},{timestamps:false})




async function connectTable(){
    await aboutUsTable.sync()
}

connectTable();


export default aboutUsTable;