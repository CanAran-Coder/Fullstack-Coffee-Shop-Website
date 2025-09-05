import axios from "axios"
import { useEffect, useState } from "react";
import ProductContent from "./ProductContent.jsx";
function Coffe() {
    const [rows,setRows] = useState([])
    useEffect(()=>{
        async function getCoffes(){
            const desserts = await axios.get("/api/desserts")
            setRows(desserts.data)
        }
        getCoffes()
    },[])
    return (  

        <>
            <ProductContent rows={rows} table={"Desserts"} setRows={setRows}/>
        </>
    );
}

export default Coffe;

<>
    
</>