import {createContext} from "react"
import { useState } from "react";

export const AuthContext = createContext();


export const AuthProvider = ({children})=>{
    const [token,setToken] = useState("")
    const [email,setEmail] = useState("")
    const [role,setRole] = useState("")
    const [username , setUsername] = useState("")
    

    

    return(
        <AuthContext.Provider value={{token,setToken,email,setEmail,role,setRole,username,setUsername}}>
            {children}
        </AuthContext.Provider>
    )
}