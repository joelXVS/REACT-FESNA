import { useDispatch, useSelector } from 'react-redux';
import { Check, Plus } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import { plants, categories, formatPrice } from '../data/plants.js';
import { addToCart, selectCartCount } from '../store/CartSlice.jsx';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = useSelector(selectCartCount);
  const addedIds = new Set(cartItems.map(item => item.id));

  return (
    <>
      <Navbar />
      <main className="page-shell">
        <section className="page-intro">
          <span className="eyebrow">OUR PLANT COLLECTION</span>
          <h1>Find your perfect plant.</h1>
          <p>Explore indoor plants for every room, style and level of experience.</p>
          <p className="catalog-cart-count" aria-live="polite">Items in cart: {cartCount}</p>
        </section>

        {categories.map(category => {
          const categoryPlants = plants.filter(plant => plant.category === category.id);
          return (
            <section className="plant-category" key={category.id}>
              <div className="category-heading">
                <div><h2>{category.name}</h2><p>{category.description}</p></div>
                <span>{categoryPlants.length} plants</span>
              </div>
              <div className="plant-grid">
                {categoryPlants.map(plant => {
                  const added = addedIds.has(plant.id);
                  return (
                    <article className="plant-card" key={plant.id}>
                      <div className="plant-photo"><img src={plant.image} alt={plant.name} loading="lazy" /></div>
                      <div className="plant-info">
                        <div><h3>{plant.name}</h3><p>{plant.description}</p></div>
                        <strong>{formatPrice(plant.price)}</strong>
                        <button className={added ? 'add-btn added' : 'add-btn'} disabled={added} onClick={() => dispatch(addToCart(plant))}>
                          {added ? <><Check size={16} /> Added to Cart</> : <><Plus size={16} /> Add to Cart</>}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </>
  );
}
