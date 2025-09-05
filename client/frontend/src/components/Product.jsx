import {Grid,Card,CardContent,CardMedia,CardActions,Button, Typography} from "@mui/material"
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext.jsx";
function Product({product}) {
    const {setCart} = useContext(CartContext)
    function handleClick(){
        setCart(prev => [...prev ,product])
    }

    return ( 
        <Grid item size={{xs:12,sm:12,md:6,lg:3}} >
            <Card className="productCard mx-3 h-100 hello wORLD" >
                <CardMedia component="img" loading="lazy" image={"/images/"+product.image} className="productCardMedia"></CardMedia>
                <Typography className="productName">~{product.name}~</Typography>
                <CardContent className="productCardContent">{product.description}</CardContent>
                <CardActions className=" justify-content-center productCardAction">
                    <Button type="button" className="productButton MuiButtons" onClick={handleClick} variant="outlined" color="dark">Add To Cart:{product.price}$</Button>
                </CardActions>
            </Card>
        </Grid>
     );
}

export default Product;