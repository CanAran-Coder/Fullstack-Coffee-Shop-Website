import axios from "axios"
import {  Stack,  Toolbar, Typography, Grid } from "@mui/material"
import { useEffect } from "react";
import Product from "../components/Product.jsx"
import { useState } from "react";
import Navbar from "./Navbar.jsx"




function MainMenu() {
    const [coffes ,setCoffes] = useState([])
    const [desserts ,setDesserts] = useState([])
    const [chocolates ,setChocolates] = useState([])
    

    
    
    async function getDatas(){
        setCoffes((await (axios.get("/api/coffes"))).data)
        setDesserts((await (axios.get("/api/desserts")) ).data)
        setChocolates((await (axios.get("/api/chocolates")) ).data)
    }

    useEffect(()=>{
        getDatas()
        
    },[])
    return (
        <Stack className="my-5">
            <Navbar></Navbar>
            <Toolbar/>

            
            <Stack className="align-items-center">
                <Typography variant="h3" className="mainMenuHeader" component={"h1"}>Coffes</Typography>
                    <Grid container spacing={2} className="m-4">
                        {coffes.map((product)=>{
                            return <Product  product={product} key={product.id} />
                        })}
                    </Grid>
            </Stack>
            <Stack className="align-items-center">
                <Typography variant="h3" className="mainMenuHeader" component={"h1"}>Chocolates</Typography>

                    <Grid container spacing={2} className="m-4">
                        {chocolates.map((product)=>{
                            return <Product product={product} key={product.id} />
                        })}
                    </Grid>

            </Stack>
            <Stack className="align-items-center">
                <Typography variant="h3"  component={"h1"}  className="mainMenuHeader">Desserts </Typography>
                    <Grid container spacing={2} className="gridContainer m-4">
                        {desserts.map((product)=>{
                            return <Product product={product} key={product.id} />
                        })}
                    </Grid>
            </Stack>

        </Stack>




    );
}

export default MainMenu;