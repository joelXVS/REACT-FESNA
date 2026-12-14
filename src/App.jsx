import { Link } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import ProductList from './pages/ProductList.jsx';
import CartItem from './pages/CartItem.jsx';
import './App.css';

function HomePage() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><Leaf size={15} /> INDOOR PLANTS & GOOD ENERGY</span>
          <h1>Welcome to <em>Paradise Nursery</em></h1>
          <p className="about-copy">
            Bring nature closer to home. Discover beautiful indoor plants selected
            to add freshness, calm and personality to every corner of your space.
          </p>
          <Link className="primary-btn" to="/plants">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
        <div className="hero-image" role="img" aria-label="Indoor plants in a bright home" />
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
