import {NavLink} from "react-router-dom"

function Sidebar() {
    return (

        <div className="d-flex flex-column sideBarContainer align-items-center">
            <label className="sideBarLabel"><h4 className="sideBarHeader">~Site Managemant~</h4></label>
            <NavLink to="/admin/dashboard/coffe" className="sideBarButton">{"-> Coffe Products"}</NavLink>
            <NavLink to="/admin/dashboard/chocolate" className="sideBarButton">{"-> Chocolate Products"}</NavLink>            
            <NavLink to="/admin/dashboard/dessert" className="sideBarButton">{"-> Dessert Products"}</NavLink>
            <NavLink to="/admin/dashboard/aboutUsText" className="sideBarButton">{"-> About Us Text"}</NavLink>
            <NavLink to="/admin/dashboard/whyWe" className="sideBarButton">{"-> Why We Items"}</NavLink>
            <NavLink to="/admin/dashboard/whyWe" className="sideBarButton">{"-> Contact Us Items"}</NavLink>
            

            <label className="sideBarLabel"><h4 className="sideBarHeader">~User Managemant~</h4></label>
            <NavLink to="/admin/dashboard/users" className="sideBarButton">{"-> Users"}</NavLink>
            <NavLink to="/admin/dashboard/admins" className="sideBarButton">{"-> Admins"}</NavLink>

        </div>
      );
}

export default Sidebar;