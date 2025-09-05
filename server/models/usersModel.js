import sequelize from "../database/db.js"
import { DataTypes } from "sequelize"

const usersTable = sequelize.define("User",{
    email:DataTypes.STRING,
    password:DataTypes.STRING,
    address:DataTypes.STRING,
    phone:DataTypes.STRING,
    city:DataTypes.STRING
},{timestamps:false})



async function connectTable(){
    await usersTable.sync()
}


connectTable()


export default usersTable;