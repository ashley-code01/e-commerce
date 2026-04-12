import { Link } from "react-router-dom";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../../Context/CartContext";

const Cart = () => {
  const { cart, cartTotal, removeFromCart, updateQty, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="lg:container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-28 h-28 bg-[#f0f2f3] rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-14 h-14 text-[#9a9caa]" />
        </div>
        <h2 className="text-3xl font-bold text-[#272343] font-inter mb-3">Your cart is empty</h2>
        <p className="text-[#636270] font-inter mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="bg-[#029fae] hover:bg-[#027a87] text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:scale-105">
          <ShoppingBag className="w-5 h-5" /> Start Shopping
        </Link>
      </div>
    );
  }

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  return (
    <div className="lg:container mx-auto px-4 py-12 lg:py-16">
      <h1 className="text-3xl font-bold text-[#272343] font-inter mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[#e1e3e5] flex gap-5 items-center">
              <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-xl bg-[#f0f2f3] shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-[#272343] font-inter mb-1 truncate">{item.title}</h3>
                {item.status && (
                  <span className="text-xs bg-[#f0f2f3] text-[#636270] px-2 py-0.5 rounded-full font-inter">{item.status}</span>
                )}
                <p className="text-lg font-bold text-[#029fae] font-inter mt-2">
                  ${(item.currentPrice ?? item.price).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="w-9 h-9 rounded-lg bg-[#f0f2f3] hover:bg-[#029fae] hover:text-white flex items-center justify-center transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold text-[#272343]">{item.quantity}</span>
                <button onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="w-9 h-9 rounded-lg bg-[#f0f2f3] hover:bg-[#029fae] hover:text-white flex items-center justify-center transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-lg font-bold text-[#272343] font-inter">
                  ${((item.currentPrice ?? item.price) * item.quantity).toFixed(2)}
                </p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 mt-1 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-600 font-inter flex items-center gap-1 transition-colors">
            <Trash2 className="w-4 h-4" /> Clear cart
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e1e3e5] sticky top-24">
            <h2 className="text-xl font-bold text-[#272343] font-inter mb-6">Order Summary</h2>
            <div className="space-y-4 text-sm font-inter">
              <div className="flex justify-between text-[#636270]">
                <span>Subtotal</span><span className="text-[#272343] font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#636270]">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-emerald-600 font-medium" : "text-[#272343] font-medium"}>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#636270]">
                <span>Tax (8%)</span><span className="text-[#272343] font-medium">${tax.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-[#9a9caa] bg-[#f0f2f3] rounded-lg p-3">
                  Add ${(50 - cartTotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="border-t border-[#e1e3e5] pt-4 flex justify-between font-bold text-lg">
                <span className="text-[#272343]">Total</span>
                <span className="text-[#029fae]">${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-[#029fae] hover:bg-[#027a87] text-white py-4 rounded-xl font-semibold font-inter mt-6 flex items-center justify-center gap-2 transition-all hover:shadow-lg">
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
            <Link to="/shop" className="block text-center text-sm text-[#636270] hover:text-[#029fae] font-inter mt-4 transition-colors">
              Continue Shopping
            </Link>

            {/* Promo code */}
            <div className="mt-6 border-t border-[#e1e3e5] pt-5">
              <p className="text-sm font-semibold text-[#272343] font-inter mb-2">Promo Code</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Enter code" className="flex-1 h-10 border border-[#e1e3e5] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae]" />
                <button className="px-4 h-10 bg-[#272343] hover:bg-[#029fae] text-white text-sm rounded-lg font-medium transition-colors">Apply</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
