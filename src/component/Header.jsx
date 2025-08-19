import { useContext } from 'react';
import logo from '../assets/logo.jpg';
import Button from './button';
import CartContext from "./store/cartContext";

const Header = () => {

    const cartCtx =useContext(CartContext);

    const totalCartItems = cartCtx.items.reduce((totalNumberOfItems,item)=>{
        return totalNumberOfItems + item.quantity;
    },0);
    return ( 
    <div id='main-header'>
        <div id="title">
        <img src={logo} />
        <h1>REACTFOOD</h1>
        </div> 
        <nav>
           
            <Button buttontype={true}>cart {totalCartItems}</Button>
        </nav>
    </div> );
}
 
export default Header;