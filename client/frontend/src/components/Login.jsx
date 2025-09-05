import { TextField, Button, Toolbar, InputAdornment } from "@mui/material"
import EmailIcon from '@mui/icons-material/Email';
import PasswordIcon from '@mui/icons-material/Password';
import { useState,useContext, useEffect} from "react";
import axios from "axios"
import {useNavigate} from "react-router-dom"
import {toast} from "react-toastify"
import { AuthContext } from "../contexts/AuthContext";
import Navbar from "./Navbar.jsx"



function Login() {
    const navigate = useNavigate()
    const [email,setEmail] = useState("")
    const [password,setPassword]= useState("")
    const {setToken} = useContext(AuthContext)
    
    useEffect(()=>{
        if(localStorage.getItem("token")){
            navigate("/")
        }
    },[])


    async function handleSubmit(event){
        event.preventDefault()
        const payload = {email:email,password:password}
        const response = await axios.post("/api/login",payload)
        if(response.data){
            localStorage.setItem("token",response.data)
            toast.success("Login Successfully!")
            setToken(localStorage.getItem("token"))
            navigate("/")

        }
        else{ 
            toast.error("User Not Found!")
        }
        
    }

    function handleChangeEmail(event){
        setEmail(event.target.value)
    }

    function handleChangePassword(event){
        setPassword(event.target.value)
    }

    return (

        <div className="loginPage">
            <Navbar></Navbar>
            <Toolbar/>
            <form className="loginPageForm" onSubmit={handleSubmit}>
                <h1 className="fw-bold">Login</h1>
                <div className="d-flex flex-column">
                    <TextField  value={email} onChange={handleChangeEmail} InputProps={{startAdornment:(
                        <InputAdornment position="start">
                        <EmailIcon sx={{color:"black"}}/>
                        </InputAdornment>
                    )}} variant="standard" color="dark" name="email" label="Email" placeholder="example@gmail.com"></TextField>
                    <TextField value={password} onChange={handleChangePassword} InputProps={{startAdornment:(
                        <InputAdornment position="start">
                            <PasswordIcon sx={{color:"black"}}/>
                        </InputAdornment>
                    )}} variant="standard" color="dark" name="password" type="password" label="Password"></TextField>
                    <Button className="MuiButtons my-1" type="submit" variant="outlined" color="dark">LogIn</Button>
                    <Button className="MuiButtons" href="/register" variant="outlined" color="dark">Go To Register Page</Button>
                </div>
            </form>
            
        </div>
    );
}

export default Login;