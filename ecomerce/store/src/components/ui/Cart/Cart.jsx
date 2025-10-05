import React, { useState, useEffect } from 'react';
import { useCart } from '../../../context/cartContext';
import { toast } from 'react-toastify';

const Cart = () => {
    const { cartItems, dispatch } = useCart();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div>
            <h3>Cart</h3>
            {cartItems.length == 0 ? (
                <p>Cart is empty</p>
            ) : (
                <div>
                    {cartItems.map(item => (
                        <div>
                            <div>
                                <strong>{item.name} - {item.price} - {item.quantity}</strong>
                            </div>
                            <div>
                                <button onClick={() => dispatch({ type: 'INCREASE_QUANTITY', payload: item.id })}>➕</button>
                                <button onClick={() => dispatch({ type: 'DECREASE_QUANTITY', payload: item.id })}>➖</button>
                                <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}>🗑️</button>
                                <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item.id })}>🛒</button>
                            </div>
                            <div>total: {total}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Cart;