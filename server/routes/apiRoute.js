import express from "express"
import coffesController from "../controller/coffesController.js"
import dessertsController from "../controller/dessertsController.js"
import chocolatesController from "../controller/chocolatesController.js"
import whyWeController from "../controller/whyWeController.js"
import contactUsController from "../controller/contactUsController.js"
import aboutUsController from "../controller/aboutUsController.js"
import registerController from "../controller/registerController.js"
import loginController from "../controller/loginController.js"
import meController from "../controller/meController.js"


const route = express.Router();

route.get("/coffes",coffesController)
route.get("/desserts",dessertsController)
route.get("/chocolates",chocolatesController)
route.get("/whyWe",whyWeController)
route.get("/contactUs",contactUsController)
route.get("/aboutUs",aboutUsController)
route.post("/register",registerController)
route.post("/login",loginController)
route.post("/me",meController)


export default route