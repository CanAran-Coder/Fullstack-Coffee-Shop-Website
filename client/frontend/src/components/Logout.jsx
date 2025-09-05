import axios from "axios";
import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";
function Logout() {
    const { setEmail, setRole, setToken } = useContext(AuthContext)
    const navigate = useNavigate()
    useEffect(() => {

        setEmail("")
        setRole("")
        localStorage.removeItem("token")
        setToken("")
        navigate("/")
        toast.success("Logout Successfully!")


    },[])




    return (
        <>
        </>
    );
}


export default Logout
