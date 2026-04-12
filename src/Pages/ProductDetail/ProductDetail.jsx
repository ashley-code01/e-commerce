import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Star, ArrowLeft, Plus, Minus, Check, Truck, Shield, RefreshCcw } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import { ALL_PRODUCTS } from "../../data/products";

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
    ))}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, cart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = ALL_PRODUCTS.find((p) => p.id === Number(id));
  const related = ALL_PRODUCTS.filter((p) => p.id !== Number(id)).slice(0, 4);

  if (!product) {
    return (
      <div className="lg:container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-[#272343] mb-4">Product not found</h2>
        <Link to="/shop" className="text-[#029fae] hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const disc = product.currentPrice ? Math.round(((product.price - product.currentPrice) / product.price) * 100) : null;
  const inCart = cart.some((i) => i.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="lg:container mx-auto px-4 py-10 lg:py-16">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#636270] hover:text-[#029fae] transition-colors mb-8 font-inter text-sm">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Image */}
        <div className="relative">
          <div className="bg-[#f0f2f3] rounded-3xl overflow-hidden aspect-square flex items-center justify-center">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          {product.status && (
            <div className={`absolute top-5 left-5 px-4 py-2 rounded-xl text-sm font-bold text-white ${product.status === "New" ? "bg-emerald-500" : "bg-rose-500"}`}>
              {product.status}
            </div>
          )}
          {disc && (
            <div className="absolute top-5 right-5 bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-bold">
              -{disc}% OFF
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <StarRating rating={product.rating} />
            <span className="text-sm text-[#636270] font-inter">({product.reviews} reviews)</span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold text-[#272343] font-inter mb-4">{product.title}</h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-[#029fae] font-inter">
              ${product.currentPrice ?? product.price}
            </span>
            {product.currentPrice && (
              <span className="text-xl text-[#9a9caa] line-through font-inter">${product.price}</span>
            )}
            {disc && (
              <span className="bg-orange-100 text-orange-600 text-sm font-semibold px-3 py-1 rounded-lg">Save {disc}%</span>
            )}
          </div>

          <p className="text-[#636270] font-inter leading-relaxed mb-8">{product.description}</p>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-2 mb-8">
              {product.tags.map((tag) => (
                <span key={tag} className="bg-[#f0f2f3] text-[#636270] text-xs px-3 py-1 rounded-full font-inter capitalize">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-semibold text-[#272343] font-inter">Quantity</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-xl bg-[#f0f2f3] hover:bg-[#029fae] hover:text-white flex items-center justify-center transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-lg font-bold text-[#272343]">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-10 h-10 rounded-xl bg-[#f0f2f3] hover:bg-[#029fae] hover:text-white flex items-center justify-center transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <button onClick={handleAddToCart}
              className={`flex-1 py-4 rounded-xl font-semibold font-inter flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg ${
                added ? "bg-emerald-500 text-white" : "bg-[#029fae] hover:bg-[#027a87] text-white"
              }`}>
              {added ? <><Check className="w-5 h-5" /> Added!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
            </button>
            <button onClick={() => toggleWishlist(product.id)}
              className={`px-5 py-4 rounded-xl border-2 transition-all duration-300 ${
                inWishlist ? "bg-rose-50 border-rose-500 text-rose-500" : "border-[#e1e3e5] text-[#272343] hover:border-rose-500 hover:text-rose-500"
              }`}>
              <Heart className={`w-5 h-5 ${inWishlist ? "fill-rose-500" : ""}`} />
            </button>
          </div>

          {inCart && (
            <Link to="/cart" className="text-sm text-[#029fae] hover:underline font-inter flex items-center gap-1 mb-4">
              <Check className="w-4 h-4" /> Already in your cart — View Cart
            </Link>
          )}

          {/* Perks */}
          <div className="border-t border-[#e1e3e5] pt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: Truck, label: "Free Shipping", sub: "On orders over $50" },
              { icon: Shield, label: "Guaranteed", sub: "Quality assured" },
              { icon: RefreshCcw, label: "Easy Returns", sub: "30-day policy" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="w-6 h-6 text-[#029fae]" />
                <p className="text-xs font-semibold text-[#272343] font-inter">{label}</p>
                <p className="text-xs text-[#9a9caa] font-inter">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      <div>
        <h2 className="text-2xl font-bold text-[#272343] font-inter mb-8">You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer" onClick={() => navigate(`/product/${p.id}`)}>
              <div className="aspect-square bg-[#f0f2f3] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <h4 className="text-sm font-semibold text-[#272343] font-inter mb-1 line-clamp-2 group-hover:text-[#029fae] transition-colors">{p.title}</h4>
                <p className="text-base font-bold text-[#029fae]">${p.currentPrice ?? p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
