import { LOGO_URL } from "../utils/constant";
import { CART_URL } from "../utils/constant";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import userContext from "../utils/userContext";
import { useSelector } from "react-redux";
const Header = () => {
  const[btnNameReact, setBtnNameReact] = useState("Login");
  const { loggedInUser } = useContext(userContext);
  //subscribing store using selector
  const cartItems = useSelector((store) => store.cart.items);
  return(
    <div className='header'>
        <div className='logo-container'>
          <img className="logo" src={LOGO_URL}/>
        </div>
        <div className='nav-items'>
           <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
             <li><Link to="/grocery">Grocery</Link></li>
            <li className="cart-container"><Link to="/cart"><img className="cart-icon" src={CART_URL}/><span>({cartItems.length} items)</span></Link></li>
            <li><a><button className="login_btn" onClick={() => {
                   btnNameReact === "Login" ? setBtnNameReact("Logout") : setBtnNameReact("Login");

                }}>{btnNameReact}</button></a></li>
            <li>{loggedInUser}</li>
           </ul>
        </div>
    </div>
  )
} 

export default Header;