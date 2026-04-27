import { useCart } from '../context/CartContext';

export function FoodCard({ food, onNavigate }) {
  const { addToCart, cartItems } = useCart();
  const quantity = cartItems[food.id]?.quantity || 0;

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-secondary-container cursor-pointer"
      onClick={() => onNavigate('detail', food)}
    >
      <div className="relative h-40 bg-surface-variant overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
          <span className="text-xs font-semibold text-on-surface">{food.rating}</span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-on-surface truncate">{food.name}</h3>
        <p className="text-xs text-secondary mt-0.5 truncate">{food.description}</p>
        <div className="flex items-center gap-2 mt-1.5 text-xs text-secondary">
          <span>🕐 {food.deliveryTime}</span>
          <span>·</span>
          <span>🔥 {food.calories} kcal</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold text-primary">${food.price.toFixed(2)}</span>
          <button
            onClick={(e) => { e.stopPropagation(); addToCart(food); }}
            className="flex items-center gap-1 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md hover:bg-opacity-90 transition-all active:scale-95"
          >
            {quantity > 0 ? (
              <span className="w-4 h-4 bg-white text-primary rounded-full text-xs font-bold flex items-center justify-center">{quantity}</span>
            ) : (
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/></svg>
            )}
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
