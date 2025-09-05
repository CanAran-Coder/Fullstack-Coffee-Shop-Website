    import { useContext, useEffect, useState } from "react";
    import { CartContext } from "../contexts/CartContext";
    import CartItem from "./CartItem";
    import { Toolbar } from "@mui/material";
    import Navbar from "./Navbar";
    function Cart() {
        const { cart ,setCart} = useContext(CartContext)
        const [totalAmount,setTotalAmount] = useState(0)
        let price = 0
        useEffect(()=>{
                cart.forEach(element => {
                    price += parseFloat(element.price)
            });
            setTotalAmount(price)

        },[])
        return (
            <div className="container-fluid">
                <Navbar></Navbar>
                <Toolbar />
                <h1 className="text-center mt-3">Your Cart</h1>
                <div className="row g-0 flex-grow-1">
                    <div className="col-8 ">
                        <div className="container">
                            <div className="cartContent row my-5 mx-2">
                                {cart.map((item,index )=> <CartItem  key={index} product={item} />)}
                            </div>
                        </div>
                    </div>

                    <div className="cartNavbar  col-4">
                        <h1 className="text-center">Payment</h1>
                        <button className="cartNavbarButton">{"Purchase:"+totalAmount+"$"}</button>
                    </div>
                </div>




            </div>




        );
    }

    export default Cart;