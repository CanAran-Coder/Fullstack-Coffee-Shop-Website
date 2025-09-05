import express from "express";
import adminLoginController from "../controller/admin/adminLoginController.js";
import adminDashboardController from "../controller/admin/adminDashboardController.js"
import adminAuth from "../auth/adminAuth.js"
import adminInsertController from "../controller/admin/adminInsertController.js"
import adminDeleteController from "../controller/admin/adminDeleteController.js"
import adminUpdateController from "../controller/admin/adminUpdateController.js";
import aboutUsTextController from "../controller/admin/aboutUsTextController.js"
import aboutUsTextPostController from "../controller/admin/aboutUsTextPostController.js"
const route = express.Router()



route.post("/login",adminLoginController)
route.get("/dashboard",adminAuth,adminDashboardController)
route.post("/insert",adminAuth,adminInsertController)
route.post("/delete",adminAuth,adminDeleteController)
route.post("/update",adminAuth,adminUpdateController)
route.get("/aboutUsText",adminAuth,aboutUsTextController)
route.post("/aboutUsText",adminAuth,aboutUsTextPostController)
export default route;