import { Toolbar, Button } from "@mui/material";
import PasswordIcon from '@mui/icons-material/Password';
import PersonIcon from '@mui/icons-material/Person';
import { useFormik } from "formik"
import { adminLoginSchema } from "../schemas/adminLoginValidation.js";
import axios from "axios";
import { toast } from "react-toastify"
import { useContext, useEffect } from "react";
import {AuthContext} from "../contexts/AuthContext.jsx"
import {useNavigate} from "react-router-dom"
function Admin() {
    const navigate = useNavigate()
    const {role,setUsername,setRole} = useContext(AuthContext)
    useEffect(()=>{
        if(localStorage.getItem("token") && role == "admin"){
            navigate("/admin/dashboard")
        }
    },[])
    async function onSubmit(values, actions) {

        const response = await axios.post("/admin/login", { username: values.username, password: values.password })
        if (!response.data.message) {
            localStorage.setItem("token", response.data.token)
            toast.success("Login Successfully!")
            const res = await axios.get("/admin/dashboard",{headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}})
            await setRole(res.data.role)
            await setUsername(res.data.username)
            navigate("/admin/dashboard")

        } else if (response.data.message == "User Not Found!") {
            toast.error(response.data.message)
        }
        else {
            toast.error("Unknown Error!")
        }
        actions.resetForm()
        await new Promise(resolve => setTimeout(resolve, 2000))

    }

    const { handleChange, handleSubmit, values, errors, isSubmitting } = useFormik({
        initialValues: {
            username: "",
            password: ""
        },
        validationSchema: adminLoginSchema,
        onSubmit
    })


    return (

        <div className="container-fluid vh-100 vw-100 d-flex justify-content-center align-items-center">
            <Toolbar />
            <form className=" d-flex flex-column adminForm " onSubmit={handleSubmit}>
                <h1>Admin Login</h1>
                <div className="d-flex flex-column my-1">
                    <label><PersonIcon className="adminLoginIcon" />Username</label>
                    <input onChange={handleChange} value={values.username} className="text-center adminLoginInput" name="username"></input>
                </div>
                <div className="d-flex flex-column my-1">
                    <label><PasswordIcon className="adminLoginIcon" />Password</label>
                    <input value={values.password} onChange={handleChange} className="text-center adminLoginInput" name="password" type="password"></input>
                </div>
                <div className="d-flex justify-content-center my-1">
                    <Button disabled={isSubmitting} type="submit" className="w-100 adminSubmitButton" color="dark" variant="outlined">LogIn</Button>
                </div>




            </form>
        </div>




    );

}

export default Admin;