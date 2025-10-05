import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './ProductList.module.css';
import { Link } from 'react-router-dom';
import Cart from '../Cart/Cart';

function ProductList() {
    const products_list = [
        { id: 1, name: 'Product 1', price: 10 },
        { id: 2, name: 'Product 2', price: 20 },
        { id: 3, name: 'Product 3', price: 30 }

    ]
    const [products, setProducts] = useState([]);

    useEffect(() => {
        setProducts(products_list);
    }, []);

    return (
        <div>
            <h2>Product List</h2>
            <ul>
                {products.map(prod => (
                    <Link to={`/products/${prod.id}`}>
                        {prod.name} - {prod.price}<br></br>
                    </Link>
                ))}
                <Cart />
            </ul>
        </div>
    )
}

export default ProductList;