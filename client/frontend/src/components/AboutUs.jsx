import axios from "axios"
import { Stack, Box, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import AboutUsItem from "./AboutUsItem";
import Navbar from "./Navbar.jsx"
function AboutUs() {
    const [whyWe,setWhyWe] = useState([])
    const [contactUs,setContactUs] = useState([])
    const [aboutUs,setAboutUs] = useState([])
    async function getDatas(){
        setWhyWe((await axios.get("/api/whyWe")).data)
        setContactUs((await axios.get("/api/contactUs")).data)
        setAboutUs((await axios.get("/api/aboutUs")).data)
    }


    useEffect(()=>{
        getDatas()
    },[])
    return (

        <Stack sx={{width:"100vw",height:"100vh"}}>
            <Navbar></Navbar>
            <Stack alignItems={"center"} justifyContent={"center"} flex={1}>
                <Stack alignItems={"center"} className="w-75 my-5" >
                    <Box textAlign={"center"}>
                        <h1>About Us</h1>
                        <Typography lineHeight={1.8} textAlign={"left"}>{aboutUs.text}</Typography>
                    </Box>
                </Stack>
            </Stack>

            <div className="d-flex flex-column footer">
                <div className="whyWe d-flex align-items-center flex-column">
                    <h1 className="whyWeTitle">Why We</h1>
                    <div className="container">
                        {whyWe.map((item) =>{
                            return <AboutUsItem item={item} key={item.id}/>
                        })}
                    </div>
                </div>
                <div className="contactUs d-flex align-items-center flex-column">
                    <h1 className="contactUsTitle">Contact Us</h1>
                    <div className="container">
                        {contactUs.map((item) =>{
                            return <AboutUsItem item={item} key={item.id}/>
                        })}
                    </div>
                </div>
            </div>

        </Stack >
    )
}

export default AboutUs;