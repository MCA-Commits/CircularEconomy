import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

const categories = ["All finds", "Furniture", "Home goods", "Electronics", "Books", "Outdoors"];

const listings = [
  {
    category: "Furniture",
    kind: "FURNITURE",
    name: "Oak dining chair",
    condition: "Gently loved",
    distance: "2 mi away",
    price: "$35",
    emoji: "🪑",
    art: "chair",
    badge: "Just added",
    search: "oak dining chair furniture wood",
  },
  {
    category: "Home goods",
    kind: "HOME GOODS",
    name: "Handmade ceramic lamp",
    condition: "Like new",
    distance: "1 mi away",
    price: "$28",
    emoji: "🏺",
    art: "lamp",
    search: "handmade ceramic table lamp home goods decor",
  },
  {
    category: "Electronics",
    kind: "ELECTRONICS",
    name: "35mm film camera",
    condition: "Great condition",
    distance: "4 mi away",
    price: "$62",
    emoji: "📷",
    art: "camera",
    badge: "A rare find",
    search: "film camera electronics photography",
  },
  {
    category: "Books",
    kind: "BOOKS",
    name: "The weekend cookbook",
    condition: "Well cared for",
    distance: "Nearby",
    price: "$12",
    emoji: "📚",
    art: "books",
    search: "weekend cookbook books cooking",
  },
  {
    category: "Outdoors",
    kind: "OUTDOORS",
    name: "City bicycle",
    condition: "Ready to ride",
    distance: "3 mi away",
    price: "$90",
    emoji: "🚲",
    art: "bike",
    search: "city bicycle bike outdoors sports",
  },
  {
    category: "Home goods",
    kind: "HOME GOODS",
    name: "Indoor plant & pot",
    condition: "Looking for a home",
    distance: "2 mi away",
    price: "$18",
    emoji: "🪴",
    art: "plant",
    search: "indoor plant pot home goods plants",
  },
];

function ListingCard({ item }) {
  return (
    <article className="listing-card">
      <div className={`listing-art listing-art-${item.art}`}>
        {item.badge && <span className="listing-badge">{item.badge}</span>}
        <span className="listing-emoji" aria-hidden="true">
          {item.emoji}
        </span>
        <span className="listing-save" aria-hidden="true">
          ♡
        </span>
      </div>
      <div className="listing-details">
        <p className="listing-category">{item.kind}</p>
        <h3>{item.name}</h3>
        <div className="listing-meta">
          <span>{item.condition}</span>
          <span aria-hidden="true">•</span>
          <span>{item.distance}</span>
        </div>
        <p className="listing-price">{item.price}</p>
      </div>
    </article>
  );
}

export function HomePage() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All finds");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!location.state?.notice) return;
    setNotice(location.state.notice);
    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate]);

  const filteredListings = useMemo(() => {
    const search = query.trim().toLowerCase();
    return listings.filter((item) => {
      const matchesCategory = category === "All finds" || item.category === category;
      return matchesCategory && (!search || item.search.includes(search));
    });
  }, [category, query]);

  function searchMarketplace(event) {
    event.preventDefault();
    document.getElementById("featured-listings")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="home-page">
      {notice && (
        <div className="home-notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}
      {user && (
        <p className="welcome-strip">
          Welcome back, {user.name}. There are plenty of good things to discover.
        </p>
      )}

      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span aria-hidden="true">✳</span> THE MARKETPLACE FOR A SECOND LIFE
          </p>
          <h1>
            Good finds.
            <br />
            <em>A lighter footprint.</em>
          </h1>
          <p className="hero-description">
            Find pre-loved pieces with plenty of life left in them—or pass along
            something you no longer need.
          </p>
          <form className="search-bar" role="search" onSubmit={searchMarketplace}>
            <label className="sr-only" htmlFor="marketplace-search">
              Search pre-loved items
            </label>
            <span className="search-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4 4" />
              </svg>
            </span>
            <input
              id="marketplace-search"
              type="search"
              placeholder="What are you looking for?"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <div className="hero-actions">
            <a className="hero-link" href="#featured-listings">
              Explore the marketplace <span aria-hidden="true">↓</span>
            </a>
            <span className="hero-note">Thoughtful finds, close to home.</span>
          </div>
          <div className="hero-proof">
            <span className="proof-avatars" aria-hidden="true">
              <i>M</i>
              <i>A</i>
              <i>J</i>
            </span>
            <span>
              <strong>Good things, shared.</strong>
              <br />A community that keeps things in use.
            </span>
          </div>
        </div>
        <div className="hero-art" aria-label="A curated selection of second-hand home goods">
          <div className="art-sun" />
          <div className="art-stem" />
          <div className="art-item art-chair"><span aria-hidden="true">🪑</span></div>
          <div className="art-item art-lamp"><span aria-hidden="true">🏺</span></div>
          <div className="art-item art-plant"><span aria-hidden="true">🪴</span></div>
          <div className="art-label">
            <span className="art-label-icon" aria-hidden="true">↗</span>
            <span><strong>Found, loved, found again.</strong><small>Every piece has a next chapter.</small></span>
          </div>
          <span className="art-caption">CIRCULAR LIVING, MADE SIMPLE</span>
        </div>
      </section>

      <section className="category-section" id="categories" aria-labelledby="category-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">A LITTLE OF EVERYTHING</p>
            <h2 id="category-title">Find your kind of good</h2>
          </div>
          <a className="section-link" href="#featured-listings">
            Browse all finds <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="category-list" role="group" aria-label="Filter by category">
          {categories.map((item, index) => (
            <button
              className={`category-chip${category === item ? " is-selected" : ""}`}
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              <span aria-hidden="true">{["✳", "⌂", "◌", "⌁", "▤", "↗"][index]}</span>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="listings-section" id="featured-listings" aria-labelledby="listings-title">
        <div className="section-heading listing-heading">
          <div>
            <p className="section-kicker">PICKED WITH A PURPOSE</p>
            <h2 id="listings-title">Good things nearby</h2>
          </div>
          <p className="listing-location"><span aria-hidden="true">⌖</span> Showing community finds</p>
        </div>
        <div className="listing-grid">
          {filteredListings.map((item) => (
            <ListingCard item={item} key={item.name} />
          ))}
        </div>
        {filteredListings.length === 0 && (
          <p className="empty-state" role="status">
            No finds match that search yet. Try another word or category.
          </p>
        )}
        <p className="demo-listing-note">A preview of the marketplace · Listings shown are examples.</p>
      </section>

      <section className="how-section" id="how-it-works" aria-labelledby="how-title">
        <div className="how-intro">
          <p className="section-kicker">A SMALLER FOOTPRINT STARTS HERE</p>
          <h2 id="how-title">
            The good stuff
            <br />
            <em>keeps going.</em>
          </h2>
          <p>
            Every time something finds a new home, we make a little more room
            for a better kind of everyday.
          </p>
        </div>
        <div className="how-steps">
          <article><span className="step-number">01</span><h3>Find something lovely</h3><p>Browse unique pre-loved pieces shared by people nearby.</p></article>
          <article><span className="step-number">02</span><h3>Give it a new home</h3><p>Connect with the seller and arrange a simple hand-off.</p></article>
          <article><span className="step-number">03</span><h3>Keep good things going</h3><p>Enjoy your find—and pass it on when it’s time.</p></article>
        </div>
      </section>

      <section className="sell-banner">
        <div>
          <p className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</p>
          <h2>Have something good to pass on?</h2>
          <p>Someone nearby might be looking for just that.</p>
        </div>
        <Link className="banner-button" to={user ? "/login" : "/register"}>
          Share an item <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className="site-footer">
        <Link className="brand footer-brand" to="/" aria-label="ReCircle home">
          <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M25.2 7.1c-8.6-.6-15.5 2-17.5 8.3-1.5 4.7 1.1 8.4 5.3 8.4 5.2 0 10.1-6.1 12.2-16.7Z" /><path d="M7.8 23.8c2.4-5.3 6.4-8.8 12.1-11.2" /></svg></span>
          <span>recircle</span>
        </Link>
        <p>Good things deserve another life.</p>
        <span>© 2026 ReCircle · Circular marketplace</span>
      </footer>
    </main>
  );
}
