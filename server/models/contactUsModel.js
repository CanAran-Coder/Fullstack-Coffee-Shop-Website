import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"


const contactUsTable = sequelize.define("ContactUsCard",{
    title:DataTypes.STRING,
    description:DataTypes.TEXT,
    image:DataTypes.STRING

},{timestamps:false})




async function connectTable(){
    await contactUsTable.sync()
}

connectTable();


export default contactUsTable;