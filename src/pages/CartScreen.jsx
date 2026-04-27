import { useCart } from '../context/CartContext';

export function CartScreen() {
  const { cartList, addToCart, removeFromCart, subtotal, deliveryFee, total, clearCart } = useCart();

  if (cartList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] px-5 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-bold text-on-surface mb-2">Your cart is empty</h2>
        <p className="text-sm text-secondary">Add some delicious food to get started!</p>
      </div>
    );
  }

  return (
    <div className="pb-40">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-2xl font-bold text-on-surface">My Cart 🛒</h1>
        <p className="text-sm text-secondary mt-0.5">{cartList.length} item{cartList.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      <div className="px-5 mt-3 space-y-3">
        {cartList.map((item) => (
          <div key={item.id} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-secondary-container">
            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-on-surface truncate">{item.name}</h3>
              <p className="text-primary font-bold text-sm mt-0.5">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => removeFromCart(item.id)}
                className="w-7 h-7 rounded-full bg-secondary-container text-on-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 10a1 1 0 011-1h8a1 1 0 010 2H6a1 1 0 01-1-1z"/></svg>
              </button>
              <span className="w-5 text-center text-sm font-bold text-on-surface">{item.quantity}</span>
              <button
                onClick={() => addToCart(item)}
                className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:bg-opacity-90 transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="mx-5 mt-6 bg-white rounded-xl p-4 border border-secondary-container shadow-sm">
        <h2 className="text-sm font-bold text-on-surface mb-3">Order Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-secondary">Subtotal</span>
            <span className="font-semibold text-on-surface">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">Delivery fee</span>
            <span className="font-semibold text-on-surface">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-secondary-container pt-2 mt-2 flex justify-between">
            <span className="font-bold text-on-surface">Total</span>
            <span className="font-bold text-primary text-base">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Delivery address */}
      <div className="mx-5 mt-3 bg-white rounded-xl p-4 border border-secondary-container shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <div>
              <p className="text-xs text-secondary">Delivery address</p>
              <p className="text-sm font-semibold text-on-surface">123 Main Street, New York</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-primary">Change</button>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-sm px-5">
        <button
          onClick={() => { alert('Order placed! 🎉'); clearCart(); }}
          className="w-full bg-primary text-white font-bold py-4 rounded-full shadow-lg active:scale-95 transition-all text-sm"
        >
          Place Order · ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
