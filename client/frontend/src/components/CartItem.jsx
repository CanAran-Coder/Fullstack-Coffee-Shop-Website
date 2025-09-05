
function CartItem({product}) {
    return ( 
        
        <div className="cartItemContainer mt-3 col-lg-3 col-md-6 col-sm-12 flex-column d-flex">
            <img src={"/images/"+product.image} className="cartItemImage"></img>
            <p className="cartItemName text-center bg-dark">{product.name+":"+product.price+"$"}</p>
            <button className="button bg-danger cartItemButton">Delete</button>
        </div>
     );
}
export default CartItem;