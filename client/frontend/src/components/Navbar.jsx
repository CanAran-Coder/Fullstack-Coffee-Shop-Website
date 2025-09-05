import {Stack,Box,Toolbar,Typography,AppBar,IconButton} from "@mui/material"
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage';
import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate()
    const {email,token } = useContext(AuthContext)

    function handleClickIcon(){
      navigate("/cart")
    }

    return ( 
        <AppBar sx={{ background: "var(--base-color)", zIndex: 999, bgcolor: "white" }}>
        <Toolbar >
          <Box className="w-50"><Typography className="fw-bold fs-5 brandName">Can's Coffee Shop{<EmojiFoodBeverageIcon color="black" />}</Typography></Box>
          <Stack direction="row" className="w-50 align-items-center justify-content-end" spacing={5}>
            <NavLink className={"appBarNavLinks"} to={"/"}>Menu</NavLink>
            <NavLink className={"appBarNavLinks"} to={"/aboutUs"}>About Us</NavLink>
            {token ? <NavLink className={"appBarNavLinks"} to={"/logout"}>Logout</NavLink> : <NavLink className={"appBarNavLinks"} to={"/login"}>Login</NavLink> }
            {email && <p className="text-black">{email.split("@")[0]}</p>}
            <Box><IconButton onClick={handleClickIcon}><ShoppingCartIcon sx={{ color: "black" }} /></IconButton></Box>
          </Stack>
        </Toolbar>
      </AppBar>
     );
}

export default Navbar
