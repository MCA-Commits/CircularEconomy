import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

const conditions = ['Like New', 'Good', 'Fair'];
const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
}

function HeartIcon({ filled }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={filled ? 'is-filled' : ''}><path d="M20.8 8.8c0 5.1-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.8a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" /></svg>;
}

function ProductCard({ product, isWishlisted, onWishlist, onDetails, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className={`condition-pill condition-${product.condition.toLowerCase().replace(' ', '-')}`}>{product.condition}</span>
        <button
          className={`wishlist-button${isWishlisted ? ' is-wishlisted' : ''}`}
          type="button"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          onClick={() => onWishlist(product.id)}
        >
          <HeartIcon filled={isWishlisted} />
        </button>
      </div>
      <div className="product-card-content">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <strong className="product-price">{formatPrice(product.price)}</strong>
        <div className="seller-meta">
          <span><span className="seller-avatar">{product.seller.charAt(0)}</span>{product.seller}</span>
          <span className="product-location"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8.2c0 4.2-6 9.2-6 9.2S4 12.4 4 8.2a6 6 0 1 1 12 0Z" /><circle cx="10" cy="8" r="2" /></svg>{product.location}</span>
        </div>
        <div className="product-actions">
          <button type="button" className="button button-secondary" onClick={() => onDetails(product)}>View details</button>
          <button type="button" className="button button-primary add-button" onClick={() => onAdd(product)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  useEffect(() => {
    if (!product) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('modal-open');
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-name">
        <button className="modal-close" type="button" aria-label="Close product details" onClick={onClose}>×</button>
        <div className="modal-image"><img src={product.image} alt={product.name} /></div>
        <div className="modal-content">
          <span className="product-category">{product.category}</span>
          <h2 id="modal-product-name">{product.name}</h2>
          <strong className="modal-price">{formatPrice(product.price)}</strong>
          <p className="modal-description">{product.description}</p>
          <div className="detail-row"><span>Condition</span><strong>{product.condition}</strong></div>
          <div className="detail-row"><span>Seller</span><strong>{product.seller}</strong></div>
          <div className="detail-row"><span>Location</span><strong>{product.location}</strong></div>
          <button type="button" className="button button-primary modal-add" onClick={() => onAdd(product)}>Add to cart <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ kicker, title, action }) {
  return (
    <div className="section-title">
      <div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div>
      {action}
    </div>
  );
}

export default function Buy() {
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All items');
  const [maxPrice, setMaxPrice] = useState('');
  const [condition, setCondition] = useState('Any condition');
  const [sort, setSort] = useState('recent');
  const [wishlisted, setWishlisted] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('recircle-wishlist') || '[]');
      return new Set(Array.isArray(saved) ? saved : []);
    } catch (error) {
      console.error('Unable to read the saved wishlist.', error);
      return new Set();
    }
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    window.localStorage.setItem('recircle-wishlist', JSON.stringify([...wishlisted]));
  }, [wishlisted]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matching = products.filter((product) => (
      (!query || product.name.toLowerCase().includes(query))
      && (category === 'All items' || product.category === category)
      && (!maxPrice || product.price <= Number(maxPrice))
      && (condition === 'Any condition' || product.condition === condition)
    ));
    if (sort === 'low') matching.sort((a, b) => a.price - b.price);
    if (sort === 'high') matching.sort((a, b) => b.price - a.price);
    if (sort === 'recent') matching.sort((a, b) => a.daysAgo - b.daysAgo);
    return matching;
  }, [search, category, maxPrice, condition, sort]);

  const toggleWishlist = (id) => {
    setWishlisted((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAdd = (product) => {
    addToCart(product);
    setToast(`${product.name} added to your cart`);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All items');
    setMaxPrice('');
    setCondition('Any condition');
    setSort('recent');
  };

  const setCategoryAndScroll = (nextCategory) => {
    setCategory(nextCategory);
    document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const recentProducts = products.slice(0, 4);
  const affordableProducts = products.filter((product) => product.price <= 500).slice(0, 4);

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag"><span /> GOOD FINDS, SECOND LIVES</span>
          <h1>Discover<br />Pre-Loved <em>Products</em></h1>
          <p>Buy Smart. Reuse More. Save Our Planet.</p>
          <form className="hero-search" role="search" onSubmit={(event) => {
            event.preventDefault();
            document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <SearchIcon />
            <input aria-label="Search products" placeholder="What are you looking for?" value={search} onChange={(event) => setSearch(event.target.value)} />
            {search && <button className="search-clear" type="button" aria-label="Clear search" onClick={() => setSearch('')}>×</button>}
            <button className="button button-primary search-submit" type="submit">Search</button>
          </form>
          <div className="hero-trust"><span>✓ Quality checked</span><span>✓ Better for the planet</span></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-photo">
            <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1100&q=90" alt="" />
            <div className="hero-note"><span className="note-icon">↗</span><span>One less thing wasted.<br /><strong>One more thing loved.</strong></span></div>
          </div>
          <span className="hero-orbit orbit-one" />
          <span className="hero-orbit orbit-two" />
          <span className="hero-leaf leaf-one">✳</span>
          <span className="hero-leaf leaf-two">✳</span>
        </div>
        <div className="hero-bottom-line"><span>MAKE ROOM FOR SOMETHING GOOD</span><span>01 — 06</span></div>
      </section>

      <section className="category-section content-shell" aria-label="Shop by category">
        <div className="category-heading"><div><span className="eyebrow">Find your next favourite</span><h2>Shop by category</h2></div><span className="category-side-note">Good things are already out there.</span></div>
        <div className="category-grid">
          {categories.map((item, index) => (
            <button className={`category-tile category-${index}${category === item ? ' selected' : ''}`} type="button" key={item} onClick={() => setCategoryAndScroll(item)}>
              <span className="category-number">0{index + 1}</span>
              <span className="category-title">{item}</span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="content-shell">
          <SectionTitle kicker="A little something special" title="Good things, picked for you" action={<button className="text-button" type="button" onClick={() => setCategoryAndScroll('All items')}>Explore all finds <span aria-hidden="true">→</span></button>} />
          <div className="featured-grid">
            {featuredProducts.map((product, index) => (
              <button type="button" key={product.id} className={`featured-card featured-card-${index}`} onClick={() => setSelectedProduct(product)}>
                <img src={product.image} alt="" loading="lazy" />
                <span className="featured-overlay" />
                <span className="featured-copy"><span>{product.category}</span><strong>{product.name}</strong><b>{formatPrice(product.price)}</b></span>
                <span className="featured-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="marketplace" className="marketplace-section content-shell">
        <SectionTitle kicker="A better way to shop" title="Find your next favourite" />
        <div className="marketplace-layout">
          <aside className="filter-sidebar" aria-label="Product filters">
            <div className="filter-heading"><h3>Filters</h3><button type="button" className="text-button" onClick={resetFilters}>Clear all</button></div>
            <div className="filter-group">
              <h4>Category</h4>
              <button type="button" className={`filter-category${category === 'All items' ? ' current' : ''}`} onClick={() => setCategory('All items')}>All items <span>{products.length}</span></button>
              {categories.map((item) => <button type="button" className={`filter-category${category === item ? ' current' : ''}`} key={item} onClick={() => setCategory(item)}>{item}<span>{products.filter((product) => product.category === item).length}</span></button>)}
            </div>
            <div className="filter-group">
              <label htmlFor="max-price">Maximum price</label>
              <div className="price-input-wrap"><span>₹</span><input id="max-price" type="number" min="0" placeholder="Any price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></div>
            </div>
            <div className="filter-group">
              <label htmlFor="condition">Condition</label>
              <select id="condition" value={condition} onChange={(event) => setCondition(event.target.value)}>
                <option>Any condition</option>
                {conditions.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="filter-eco-note"><span aria-hidden="true">✳</span><p>Every reused product keeps good things in circulation.</p></div>
          </aside>
          <div className="product-results">
            <div className="results-toolbar">
              <p><strong>{filteredProducts.length}</strong> finds to fall for</p>
              <label className="sort-control" htmlFor="sort-products"><span>Sort by</span>
                <select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="recent">Recently added</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </label>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((product) => <ProductCard key={product.id} product={product} isWishlisted={wishlisted.has(product.id)} onWishlist={toggleWishlist} onDetails={setSelectedProduct} onAdd={handleAdd} />)}
              </div>
            ) : (
              <div className="no-results">
                <span aria-hidden="true">⌕</span>
                <h3>No finds just yet</h3>
                <p>Try a different search or loosen up your filters.</p>
                <button className="button button-secondary" type="button" onClick={resetFilters}>Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="discovery-section content-shell">
        <div className="discovery-panel">
          <div className="discovery-copy"><span className="eyebrow">The nice little finds</span><h2>Lovely things.<br /><em>Lovely prices.</em></h2><p>Good quality doesn't have to cost the earth. Start with something under ₹500.</p><button className="button button-light" type="button" onClick={() => { setMaxPrice('500'); setCategory('All items'); document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' }); }}>Shop affordable deals <span aria-hidden="true">→</span></button></div>
          <div className="deal-products">{affordableProducts.map((product) => <button type="button" className="deal-card" key={product.id} onClick={() => setSelectedProduct(product)}><img src={product.image} alt="" loading="lazy" /><span><strong>{product.name}</strong><b>{formatPrice(product.price)}</b></span></button>)}</div>
          <span className="discovery-spark" aria-hidden="true">✳</span>
        </div>
        <div className="recent-section">
          <SectionTitle kicker="Just found their way here" title="Freshly listed" action={<button className="text-button" type="button" onClick={() => { setSort('recent'); document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' }); }}>See all new finds <span aria-hidden="true">→</span></button>} />
          <div className="recent-grid">{recentProducts.map((product) => <button type="button" className="recent-card" key={product.id} onClick={() => setSelectedProduct(product)}><span className="recent-image"><img src={product.image} alt="" loading="lazy" /><span>New find</span></span><span className="recent-info"><span>{product.category}</span><strong>{product.name}</strong><b>{formatPrice(product.price)}</b></span></button>)}</div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="content-shell benefits-inner">
          <div className="benefit-intro"><span className="eyebrow">A small choice, a big difference</span><h2>Good for your wallet.<br /><em>Gentler on our world.</em></h2><p>Shopping second-hand is a simple way to make what we already have go further.</p></div>
          <div className="benefit-item"><span className="benefit-icon">↗</span><strong>Spend a little less</strong><p>Find quality at prices that leave a little extra for you.</p></div>
          <div className="benefit-item"><span className="benefit-icon">↻</span><strong>Keep good things going</strong><p>Give useful products a new home instead of a landfill.</p></div>
          <div className="benefit-item"><span className="benefit-icon">♡</span><strong>Choose with care</strong><p>Small, thoughtful choices add up to a lighter footprint.</p></div>
        </div>
      </section>

      <footer className="site-footer"><div className="content-shell footer-inner"><Link className="brand footer-brand" to="/buy"><span className="brand-mark" aria-hidden="true">↻</span><span>re<span>circle</span></span></Link><p>Good things deserve another go.</p><span>© {new Date().getFullYear()} ReCircle Marketplace</span></div></footer>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={handleAdd} />
      {toast && <div className="toast-message" role="status"><span>✓</span>{toast}</div>}
    </main>
  );
}
