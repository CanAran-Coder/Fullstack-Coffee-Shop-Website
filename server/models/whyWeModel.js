import { DataTypes } from "sequelize"
import sequelize from "../database/db.js"


const whyWeTable = sequelize.define("WhyWeCard",{
    title:DataTypes.STRING,
    description:DataTypes.TEXT,
    image:DataTypes.STRING

},{timestamps:false})




async function connectTable(){
    await whyWeTable.sync()
}

connectTable();


export default whyWeTable;