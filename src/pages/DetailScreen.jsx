import { useCart } from '../context/CartContext';

export function DetailScreen({ food, onBack }) {
  const { addToCart, removeFromCart, cartItems } = useCart();
  const quantity = cartItems[food.id]?.quantity || 0;

  return (
    <div className="pb-28">
      {/* Hero image */}
      <div className="relative h-72 bg-surface-variant overflow-hidden">
        <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button
          onClick={onBack}
          className="absolute top-5 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md"
        >
          <svg className="w-5 h-5 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1">
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
          <span className="text-xs font-bold text-on-surface">{food.rating}</span>
          <span className="text-xs text-secondary">({food.reviews} reviews)</span>
        </div>
      </div>

      <div className="px-5 pt-5">
        <h1 className="text-2xl font-bold text-on-surface">{food.name}</h1>

        <div className="flex items-center gap-4 mt-2 text-sm text-secondary">
          <span className="flex items-center gap-1">🕐 {food.deliveryTime}</span>
          <span className="flex items-center gap-1">🔥 {food.calories} kcal</span>
        </div>

        <p className="mt-4 text-sm text-secondary leading-relaxed">{food.description}</p>

        {/* Size */}
        <div className="mt-5">
          <h2 className="text-sm font-bold text-on-surface mb-2">Choose Size</h2>
          <div className="flex gap-2">
            {['Small', 'Regular', 'Large'].map((s, i) => (
              <button key={s} className={`flex-1 py-2 rounded-full text-xs font-semibold border transition-all ${i === 1 ? 'bg-primary text-white border-primary' : 'bg-secondary-container text-on-secondary-container border-transparent'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Price + Add to cart */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-xs text-secondary">Price</p>
            <p className="text-2xl font-bold text-primary">${food.price.toFixed(2)}</p>
          </div>
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(food)}
              className="flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-full shadow-md active:scale-95 transition-all text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/></svg>
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <button onClick={() => removeFromCart(food.id)} className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center">
                <svg className="w-5 h-5 text-on-surface" fill="currentColor" viewBox="0 0 20 20"><path d="M5 10a1 1 0 011-1h8a1 1 0 010 2H6a1 1 0 01-1-1z"/></svg>
              </button>
              <span className="text-lg font-bold text-on-surface">{quantity}</span>
              <button onClick={() => addToCart(food)} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
