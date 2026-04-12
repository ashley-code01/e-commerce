import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Trash2, HeartOff } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import { ALL_PRODUCTS } from "../../data/products";

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const navigate = useNavigate();
  const items = ALL_PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="lg:container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-28 h-28 bg-[#f0f2f3] rounded-full flex items-center justify-center mb-6">
          <HeartOff className="w-14 h-14 text-[#9a9caa]" />
        </div>
        <h2 className="text-3xl font-bold text-[#272343] font-inter mb-3">Your wishlist is empty</h2>
        <p className="text-[#636270] font-inter mb-8">Save items you love and come back to them later.</p>
        <Link to="/shop" className="bg-[#029fae] hover:bg-[#027a87] text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:scale-105">
          <Heart className="w-5 h-5" /> Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="lg:container mx-auto px-4 py-12 lg:py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[#272343] font-inter">
          My Wishlist <span className="text-[#029fae]">({items.length})</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="relative overflow-hidden aspect-square bg-[#f0f2f3] cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
              <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {product.status && (
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-semibold text-white ${
                  product.status === "New" ? "bg-emerald-500" : "bg-rose-500"
                }`}>{product.status}</div>
              )}
              <button onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                className="absolute top-3 right-3 bg-white/90 hover:bg-rose-50 p-2 rounded-full shadow-md transition-all hover:scale-110">
                <Trash2 className="w-4 h-4 text-rose-500" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-[#272343] font-inter mb-2 cursor-pointer hover:text-[#029fae] transition-colors" onClick={() => navigate(`/product/${product.id}`)}>
                {product.title}
              </h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[#272343]">${product.currentPrice ?? product.price}</span>
                  {product.currentPrice && <span className="text-sm text-[#9a9caa] line-through">${product.price}</span>}
                </div>
                <button onClick={() => addToCart(product)}
                  className="bg-[#029fae] hover:bg-[#027a87] text-white p-2.5 rounded-lg transition-colors shadow-sm hover:shadow-md"
                  aria-label="Add to cart">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
