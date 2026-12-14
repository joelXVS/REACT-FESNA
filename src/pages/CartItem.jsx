import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import { decreaseQuantity, increaseQuantity, removeFromCart, selectCartCount, selectCartTotal } from '../store/CartSlice.jsx';
import { formatPrice } from '../data/plants.js';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);

  return (
    <>
      <Navbar />
      <main className="page-shell cart-page">
        <section className="page-intro"><span className="eyebrow">YOUR SELECTION</span><h1>Your Shopping Cart.</h1><p>Your new plants are almost home.</p></section>
        {items.length === 0 ? (
          <div className="empty-cart"><ShoppingBag size={42} /><h2>Your cart is waiting for plants.</h2><p>Explore the collection and find your favorites.</p><Link className="primary-btn" to="/plants">Continue Shopping <ArrowLeft size={17} /></Link></div>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              <div className="cart-subtitle">{count} {count === 1 ? 'item' : 'items'}</div>
              {items.map(item => (
                <article className="cart-item" key={item.id}>
                  <img className="cart-item-image" src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-unit-price">{formatPrice(item.price)} <span>per unit</span></p>
                    <div className="quantity-control">
                      <button aria-label={'Decrease ' + item.name} onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={15} /></button>
                      <span>{item.quantity}</span>
                      <button aria-label={'Increase ' + item.name} onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={15} /></button>
                    </div>
                  </div>
                  <div className="cart-item-end">
                    <strong className="cart-item-total">{formatPrice(item.price * item.quantity)}</strong>
                    <button className="cart-item-delete remove-btn" aria-label={'Delete ' + item.name} onClick={() => dispatch(removeFromCart(item.id))}><Trash2 size={17} /> Delete</button>
                  </div>
                </article>
              ))}
              <Link className="continue-link" to="/plants"><ArrowLeft size={16} /> Continue Shopping</Link>
            </section>
            <aside className="order-summary">
              <h2>Order Summary</h2>
              <div><span>Items</span><strong>{count}</strong></div>
              <div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <button className="checkout-btn" onClick={() => window.alert('Coming Soon! Checkout will be available soon.')}>Checkout</button>
              <p>Secure checkout coming soon.</p>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}
