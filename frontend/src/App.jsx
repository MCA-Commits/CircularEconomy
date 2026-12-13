import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext.jsx";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { RegisterPage } from "./pages/RegisterPage.jsx";
import Payment from "./payment/pages/Payment.jsx";
import "./styles/site.css";

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="ReCircle home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M25.2 7.1c-8.6-.6-15.5 2-17.5 8.3-1.5 4.7 1.1 8.4 5.3 8.4 5.2 0 10.1-6.1 12.2-16.7Z" />
          <path d="M7.8 23.8c2.4-5.3 6.4-8.8 12.1-11.2" />
        </svg>
      </span>
      <span>recircle</span>
    </Link>
  );
}

function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  const navigate = useNavigate();

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      setLogoutError(error.message);
    }
  }

  return (
    <>
      <header className="site-header">
        <Brand />
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/#categories">Categories</Link>
          <Link to="/#featured-listings">Explore</Link>
          <Link to="/#how-it-works">How it works</Link>
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="header-greeting">Hi, {user.name.split(" ")[0]}</span>
              <button className="header-login" type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              {!loading && (
                <Link className="header-login" to="/login">
                  Log in
                </Link>
              )}
              <Link className="header-sell" to="/register">
                Sell an item <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </div>
      </header>
      {logoutError && (
        <p className="site-error" role="alert">
          {logoutError}
        </p>
      )}
    </>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <p className="section-kicker">NOT QUITE THE RIGHT PLACE</p>
      <h1>We couldn’t find that page.</h1>
      <Link to="/">Back to the marketplace</Link>
    </main>
  );
}

function AppFrame() {
  const { sessionError } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const targetId = decodeURIComponent(location.hash.slice(1));
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [location.pathname, location.hash]);

  return (
    <div className="app-shell">
      <SiteHeader />
      {sessionError && (
        <p className="site-error session-error" role="alert">
          Couldn’t verify your saved session: {sessionError}
        </p>
      )}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/payment" element={<Payment />} /> 
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export function App() {
  return <AppFrame />;
}
