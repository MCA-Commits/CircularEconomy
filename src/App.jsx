import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Buy from './pages/Buy.jsx';
import Cart from './pages/Cart.jsx';
import Payment from './pages/Payment.jsx';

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
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem('recircle-theme');
      const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
      document.documentElement.dataset.theme = initialTheme;
      return initialTheme;
    } catch (error) {
      console.error('Unable to read the saved theme.', error);
      document.documentElement.dataset.theme = 'light';
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#17231c' : '#f6f7f1',
    );
    try {
      window.localStorage.setItem('recircle-theme', theme);
    } catch (error) {
      console.error('Unable to save the selected theme.', error);
    }
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))} />
      <Routes>
        <Route path="/" element={<Navigate to="/buy" replace />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
        <Route path="/add-product" element={<Placeholder title="Add Product" />} />
        <Route path="*" element={<Navigate to="/buy" replace />} />
      </Routes>
    </>
  );
}
