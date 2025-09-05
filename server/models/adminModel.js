import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"



const adminTable = sequelize.define("Admin",{
username:DataTypes.STRING,
password:DataTypes.STRING
},{timestamps:false})


async function connectTable(){

    await adminTable.sync()

}

connectTable()



export default adminTable

