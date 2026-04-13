// src/App.js
import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { products } from './data/products';

// Pages
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

// Composants
import ProductCard from './components/ProductCard';

function App() {
  const [cart, setCart] = useState([]);
  
  // --- Fonctions de Gestion du Panier ---

  const addToCart = (productToAdd) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return currentCart.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...currentCart, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(currentCart => currentCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    setCart((currentCart) => {
      if (newQuantity <= 0) {
        return currentCart.filter(item => item.id !== productId);
      }
      return currentCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };
  
  const clearCart = () => {
    setCart([]);
  };
  
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  
  // Compte le nombre total d'articles (pas seulement les types)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0); 

  // --- Composant Page d'Accueil ---
  const HomePage = () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
  
  // --- Styles des Boutons de Navigation ---
  const navButtonStyle = {
      padding: '8px 15px',
      borderRadius: '4px',
      fontWeight: 'bold',
      border: '1px solid transparent',
      textDecoration: 'none', 
      transition: 'background-color 0.2s',
      display: 'inline-block',
      textAlign: 'center',
      cursor: 'pointer' // Ajout pour confirmer l'aspect bouton
  };

  const catalogueButtonStyle = {
      ...navButtonStyle,
      backgroundColor: 'white',
      color: '#333',
      border: '1px solid #ddd',
      marginRight: '15px'
  };

  const cartButtonStyle = {
      ...navButtonStyle,
      backgroundColor: '#387c6d', // Couleur d'accent vert
      color: 'white',
      border: 'none',
  };


  return (
    <div className="App">
      {/* ➡️ Navigation avec Boutons Stylisés */}
      <nav style={{ 
          padding: '20px 40px', 
          background: 'white', 
          borderBottom: '1px solid #f0f0f0', 
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
      }}>
        <Link to="/" style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#09998dff' }}>
           HOME DECO
        </Link>
        <div>
          {/* Bouton CATALOGUE (avec effet hover simple) */}
          <Link 
            to="/" 
            style={catalogueButtonStyle} 
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'} 
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
          >
            Catalogue
          </Link>
          
          {/* Bouton PANIER (avec effet hover simple) */}
          <Link 
            to="/cart" 
            style={cartButtonStyle} 
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2c5f54'} 
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#387c6d'}
          >
             Panier ({totalItems})
          </Link>
        </div>
      </nav>

      <main style={{ padding: '40px 20px' }}>
        {/* 🛣️ Définition des Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route 
            path="/cart" 
            element={
              <CartPage 
                cartItems={cart} 
                removeFromCart={removeFromCart} 
                updateQuantity={updateQuantity}
              />
            } 
          />
          
          <Route 
            path="/product/:id" 
            element={<ProductDetail addToCart={addToCart} />} 
          />
          
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                cartItems={cart}
                totalPrice={totalPrice}
                clearCart={clearCart}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;