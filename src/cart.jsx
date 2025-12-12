import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {addItemToCart, removeItemFromCart, clearCart } from "./redux/cartSlice";
import { Link } from "react-router-dom";

export const ShoppingCart = () => {

  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const dispatch = useDispatch();

  return(
    <div className="shoppingcart">
      <h2>Your Shopping Cart ({totalQuantity} items)</h2>
      {cartItems.length === 0 ? (<h3>Your cart is empty</h3>) : (
        <div>
          <h3>You have {totalQuantity} items in your cart</h3>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                {item.name} <img src={item.image} alt={item.name} /> 
                <p>Item: ${item.price} x {item.quantity}</p>
                <p>Total Item Amount: ${item.price*item.quantity}</p>
                <div className="buttonpack">
                <button onClick={() => dispatch(removeItemFromCart(item.id))}>-</button>
                {item.quantity}
                <button onClick={() => dispatch(addItemToCart(item))}>+</button>
                </div>
                <button onClick={() => dispatch(removeItemFromCart(item.id))}>Remove</button>
              </li>
            ))}
          </ul>
          
          <h3>Total Amount: ${totalAmount}</h3>
          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </div>

      )}
      <button>Check Out(not able yet)</button>
      <Link to="/products"><button>Back to Products</button></Link>
    </div>
  );
}

export default ShoppingCart;