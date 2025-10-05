import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from './components/ui/Login/Login';
import Signup from './components/ui/Signup/Signup';
import Dashboard from './components/ui/Dashboard/Dashboard';
import ProductList from './components/ui/Product/ProductList';
import ProductDetail from './components/ui/Product/Product';
import { AuthProvider } from './context/authContext';
import { CartProvider } from './context/cartContext';
import ProtectedRoute from './components/ProtectedRoute';


function App() {

  return (
    <>
      <AuthProvider>
        <CartProvider>
          <Router>
            <Routes>
              <Route path='/' element={<Signup />} />
              <Route path='/login' element={<Login />} />
              <Route path='/signup' element={<Signup />} />
              <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path='/products' element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
              <Route path='/products/:id' element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
            </Routes>
          </Router>
        </CartProvider >
      </AuthProvider>
    </>
  )

}

export default App
