import React, { useState, useEffect } from "react";
import axios from 'axios';
import { useParams } from "react-router-dom";
import { useCart } from "../../../context/cartContext";
import Cart from "../Cart/Cart";

function ProductDetail() {

    const products_list = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 20 },
        { id: 3, name: 'Product 3', price: 30 }
    ]

    const { id } = useParams();
    const [product, setProduct] = useState({})

    useEffect(() => {
        products_list.map(prod => {
            if (prod.id == parseInt(id)) {
                setProduct(prod);
                console.log("I am the mapped product", prod);
            }
        });
    }, [id]);
    console.log("I am the state product", product);

    const { dispatch } = useCart();

    const add_to_cart = () => {
        dispatch({type: 'ADD_TO_CART', payload: product})
    }


    return (
        <div>
            <h2>Product Detail</h2>
            <h3>{product.name}</h3>
            <h4>{product.price}</h4>
            <button onClick={add_to_cart}>Add to cart 🛒</button>

            <Cart />
        </div>
    )
}

export default ProductDetail;