import cors from "cors"
import dotenv from "dotenv"
import path from "path"
dotenv.config({path:path.join(path.resolve(),".env")})
import express from "express"
import ApiRoute from "./routes/apiRoute.js"
import AdminRoute from "./routes/adminRoute.js"
import bcrypt from "bcrypt"

//Configurations
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

app.use("/images",express.static(path.join(path.resolve(),"public/images")))
//Configurations





app.use("/api",ApiRoute)
app.use("/admin",AdminRoute)








app.listen(process.env.SERVER_PORT)