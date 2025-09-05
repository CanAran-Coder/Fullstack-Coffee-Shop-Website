import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Sidebar from "./Dashboards/Sidebar";
import { Outlet } from "react-router-dom";
function Dashboard() {
    const {role} = useContext(AuthContext)
    return ( 
        <>

            { role == "admin" ?
            
                
                <div id="Dashboard">
                    <Sidebar></Sidebar>
                    <div id="DashboardContent">
                        <Outlet/>
                    </div>
                </div>
            
            : ""}

        </>
     );
}

export default Dashboard;