import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Buy from './pages/Buy.jsx';
import Cart from './pages/Cart.jsx';

function Placeholder({ title }) {
  return (
    <main className="placeholder-page">
      <span className="eyebrow">ReCircle marketplace</span>
      <h1>{title}</h1>
      <p>This page is ready to connect to your {title.toLowerCase()} module.</p>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/buy" replace />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
        <Route path="/add-product" element={<Placeholder title="Add Product" />} />
        <Route path="*" element={<Navigate to="/buy" replace />} />
      </Routes>
    </>
  );
}
