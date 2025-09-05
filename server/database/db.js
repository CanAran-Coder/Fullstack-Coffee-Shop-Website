import { Sequelize } from "sequelize"
import dotenv from "dotenv"
import path from "path"
dotenv.config()


const db = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASS,{host:process.env.DB_HOST,dialect:process.env.DB_DIALECT})

try{
    await db.authenticate();
    console.log("Database Connection Successfully!")
}
catch{
    console.log("Database Connection Error!")
}



export default db;
