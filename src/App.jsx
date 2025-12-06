import React from 'react';
import { Routes, Route } from 'react-router';
import MainLayout from './layouts/main_layout';
import Home from './pages/home';
import Wishlist from './pages/wishlist';
import Cart from './pages/cart';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<MainLayout />}>
       <Route path="/" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
};

export default App;