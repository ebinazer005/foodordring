import Model from "./model";
import { useContext } from "react";
import CartContext from "./store/cartContext";
import { formatPrice } from "./formater";
import Button from "./button";
const Cart = () => {
    const cartCtx = useContext(CartContext);
    const cartTotal = cartCtx.items.reduce((totalPrice,item)=>totalPrice + item.quantity * item.price,0);
    return ( <>

        <Model className="cart" open={true}>
            <h2>Your Cart</h2>
            <ul>
            {cartCtx.items.map(()=>(
                <li key={item.id} >
                    {item.name} -{item.quantity}
                </li>
            ))}
            </ul>
            <p className="cart-total">{formatPrice.format(cartTotal)}</p>
            <Button textOnly>close</Button>
            <Button>check out</Button>
        </Model>
    </> );
}
 
export default Cart;