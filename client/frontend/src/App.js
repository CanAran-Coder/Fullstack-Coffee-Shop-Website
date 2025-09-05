import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense, useContext, useEffect } from "react";
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css"
import { ToastContainer } from "react-toastify";
import { AuthContext } from "./contexts/AuthContext.jsx";
import axios from "axios";

function App() {
  const {setEmail,setRole,token, setToken,setUsername } = useContext(AuthContext)

  useEffect(()=>{
    if(!localStorage.getItem("token")) return;
    async function getUser(){
      const jwtToken = localStorage.getItem("token") 
      const response = await axios.post("/api/me",{jwtToken})
      if(response.data.message === "TokenExpired"){
        localStorage.removeItem("token")
      }
      else{
        const {resEmail,resRole,resUsername} = response.data
        setEmail(resEmail)
        setRole(resRole)
        setUsername(resUsername)
        setToken(localStorage.getItem("token"))

      }

    }
    
    getUser()
  },[token])

  

  const MainMenu = lazy(() => import("./components/MainMenu.jsx"))
  const AboutUs = lazy(() => import("./components/AboutUs.jsx"))
  const Login = lazy(() => import("./components/Login.jsx"))
  const Register = lazy(() => import("./components/Register.jsx"))
  const Logout = lazy(()=> import("./components/Logout.jsx"))
  const Admin = lazy(()=> import("./components/Admin.jsx"))
  const Dashboard = lazy(()=> import("./components/Dashboard.jsx"))
  const Coffe = lazy(()=> import("./components/Dashboards/Coffe.jsx"))
  const AdminIndex = lazy(()=> import("./components/Dashboards/index.jsx"))
  const Chocolate = lazy(()=>import("./components/Dashboards/Chocolate.jsx"))
  const Dessert = lazy(()=> import("./components/Dashboards/Dessert.jsx"))
  const AboutUsText = lazy(()=> import("./components/Dashboards/AboutUsText.jsx"))
  const Cart = lazy(()=> import("./components/Cart.jsx"))

  
  return (
    <BrowserRouter>

      <Suspense>
        <Routes>
          <Route path="/" element={<MainMenu />}></Route>
          <Route path="/aboutUs" element={<AboutUs />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/logout" element={<Logout />}></Route>
          <Route path="/admin" element={<Admin/>}></Route> 
          <Route path="admin/dashboard" element={<Dashboard/>}>
            <Route index element={<AdminIndex/>}></Route>
            <Route path="coffe" element={<Coffe/>}></Route>
            <Route path="chocolate" element={<Chocolate/>}></Route>
            <Route path="dessert" element={<Dessert/>}></Route>
            <Route path="aboutUsText" element={<AboutUsText/>}></Route>
          </Route>
          <Route path="/cart" element={<Cart/>}></Route>
            
        </Routes>
      </Suspense>

      <ToastContainer position="top-right" autoClose={3000} theme="colored"></ToastContainer>
    </BrowserRouter>


  );
}

export default App;
