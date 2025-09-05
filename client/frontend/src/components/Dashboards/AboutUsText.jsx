import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

function AboutUsText() {
    const[aboutUsText,setAboutUsText] = useState()
    useEffect(()=>{
        async function getData(){
                setAboutUsText((await axios.get("/admin/aboutUsText",{headers:{Authorization:"Bearer "+localStorage.getItem("token")}})).data.text)
        }
        getData()
    },[])

    async function handleClick(){
        const response = await axios.post("/admin/aboutUsText",{aboutUsText},{headers:{Authorization:"Bearer "+localStorage.getItem("token")}})

    }
    return ( 
        <div className="w-100 h-100 d-flex justify-content-center align-items-center">
            <div className="w-75 h-75 d-flex flex-column" >
            <h1 className="aboutUsTextHeader">About Us Text</h1>
            <textarea value={aboutUsText} onChange={e => setAboutUsText(e.target.value)} className="flex-grow-1 aboutUsTextContent"></textarea>
            <button className="aboutUsTextButton" onClick={handleClick}>Submit</button>
        </div>
        </div>
        
     );
}

export default AboutUsText;