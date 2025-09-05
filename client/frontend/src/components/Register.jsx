import { TextField, Button, Toolbar, InputAdornment } from "@mui/material"
import EmailIcon from '@mui/icons-material/Email';
import PasswordIcon from '@mui/icons-material/Password';
import { useFormik } from "formik"
import registerValidation from "../schemas/registerValidation";
import { toast } from "react-toastify"
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";



function Register() {
    const {setToken} = useContext(AuthContext)
    const navigate = useNavigate()
    async function onSubmit(values, actions) {
        try {
            const response = await axios.post("/api/register", values)
            if (!response.data) {
                toast.warning("Email Allready Taken!")
                await new Promise((resolve) => setTimeout(resolve, 1000))
                actions.resetForm()
            }
            else if (response.data) {
                toast.success("Registiration Successfully!")
                const loginResponse = await axios.post("/api/login", response.data)
                if(loginResponse.data){
                    localStorage.setItem("token",loginResponse.data)
                    toast.success("Login Successfully!")
                    setToken(loginResponse.data)
                    navigate("/")
                }

            }
            else {
                toast.error("Unknown Error!")
                await new Promise((resolve) => setTimeout(resolve, 1000))
                actions.resetForm()
            }

        }
        catch {
            toast.error("Unknown Error!")
        }


        await new Promise((resolve) => setTimeout(resolve, 1000))
        actions.resetForm()
    }

    const { values, handleChange, handleSubmit, isSubmitting, errors } = useFormik({
        initialValues: {
            email: "",
            password: "",
            confirmPassword: ""
        },
        validationSchema: registerValidation,
        onSubmit
    })

    return (
        <div className="loginPage">
            <Toolbar />
            <form className="loginPageForm" onSubmit={handleSubmit}>
                <h1 className="fw-bold">Register</h1>
                <div className="d-flex flex-column">
                    <TextField sx={{ border: "red" }} onChange={handleChange} value={values.email} InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <EmailIcon sx={{ color: "black" }} />
                            </InputAdornment>
                        )
                    }} className={errors.email ? "input-error" : ""} variant="standard" color="dark" name="email" label="Email" placeholder="example@gmail.com" ></TextField>
                    {errors.email && <p className="error">{errors.email}</p>}
                    <TextField value={values.password} onChange={handleChange} InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <PasswordIcon sx={{ color: "black" }} />
                            </InputAdornment>
                        )
                    }} variant="standard" color="dark" name="password" type="password" label="Password" className={errors.password ? "input-error" : ""}></TextField>
                    {errors.password && <p className="error">{errors.password}</p>}
                    <TextField value={values.confirmPassword} onChange={handleChange} InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <PasswordIcon sx={{ color: "black" }} />
                            </InputAdornment>
                        )
                    }} variant="standard" color="dark" name="confirmPassword" type="password" label="Password" className={errors.confirmPassword ? "input-error" : ""}></TextField>
                    {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
                    <Button disabled={isSubmitting} className="MuiButtons my-1" type="submit" variant="outlined" color="dark">Register</Button>

                </div>
            </form>

        </div>
    );
}

export default Register
