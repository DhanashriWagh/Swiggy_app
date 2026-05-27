
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../utils/cartSlice';

const Cart = () => {
 const cartItems = useSelector((store) => store.cart.items);
 const dispatch = useDispatch();
 const handleClearCart = () => {
   dispatch(clearCart());
 }

 //console.log(cartItems);
  return (
    <div className='max-w-3xl mx-auto my-8 p-6 bg-white'>
       <div className='text-center shadow-md shadow-gray-800'>
         <h1 className='text-2xl font-bold'>Cart</h1>
         <button className='p-2 m-2 bg-blue-700 text-white rounded-lg' onClick={handleClearCart}>Clear Cart</button>
         <div className='grid grid-cols-2 gap-4'>
             <div>
                {cartItems?.length === 0 ?(
                    <p>Your cart is empty</p>
                ): 
                (cartItems?.map((item) => (
                      <p>{item?.card?.info?.name}</p>
                )))}
             </div>
             <div></div>
         </div>
       </div>
    </div>
  )
}

export default Cart