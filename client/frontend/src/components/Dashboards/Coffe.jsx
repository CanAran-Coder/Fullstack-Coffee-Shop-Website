import axios from "axios"
import { useEffect, useState } from "react";
import ProductContent from "./ProductContent.jsx";
function Coffe() {
    const [rows,setRows] = useState([])
    useEffect(()=>{
        async function getCoffes(){
            const coffes = await axios.get("/api/coffes")
            setRows(coffes.data)
        }
        getCoffes()
    },[])
    return (  

        <>
            <ProductContent rows={rows} table={"Coffes"} setRows={setRows}/>
        </>
    );
}

export default Coffe;

<>
    
</>