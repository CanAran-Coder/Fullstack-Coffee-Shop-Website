import axios from "axios"
import { useEffect, useState } from "react";
import ProductContent from "./ProductContent.jsx";
function Coffe() {
    const [rows,setRows] = useState([])
    useEffect(()=>{
        async function getCoffes(){
            const chocolates = await axios.get("/api/chocolates")
            setRows(chocolates.data)
        }
        getCoffes()
    },[])
    return (  

        <>
            <ProductContent rows={rows} table={"Chocolates"} setRows={setRows}/>
        </>
    );
}

export default Coffe;

<>
    
</>