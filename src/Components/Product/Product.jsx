import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionTitle from "../SectionTitle/SectionTitle";
import { ShoppingCart, Heart, Eye, Star, TrendingUp, Sparkles } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import { ALL_PRODUCTS } from "../../data/products";

const TABS = [
  { id: 0, label: "All Products", filter: "all", icon: Sparkles },
  { id: 1, label: "Newest",       filter: "newest",     icon: Star },
  { id: 2, label: "Trending",     filter: "trending",   icon: TrendingUp },
  { id: 3, label: "Best Seller",  filter: "best_seller",icon: Heart },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
    ))}
  </div>
);

const Product = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [hoveredId, setHoveredId] = useState(null);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const navigate = useNavigate();

  const filtered = activeTab.filter === "all"
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter((p) => p.category === activeTab.filter);

  const discount = (price, currentPrice) =>
    currentPrice ? Math.round(((price - currentPrice) / price) * 100) : null;

  return (
    <div className="lg:container mx-auto px-4 py-12 lg:py-20">
      <div className="flex flex-col items-center justify-center mb-12">
        <SectionTitle title="Our Products" textAlign="center" mb="mb-8" />

        <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab.id === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab)}
                className={`group relative px-6 py-3 rounded-xl font-medium text-sm lg:text-base transition-all duration-300 flex items-center gap-2 ${
                  isActive ? "bg-[#029fae] text-white shadow-lg shadow-[#029fae]/30 scale-105" : "bg-white text-[#636270] hover:bg-gray-50 hover:text-[#029fae] shadow-sm hover:shadow-md"
                }`}>
                <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                <span className="font-inter capitalize">{tab.label}</span>
                {isActive && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg" />}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-[#636270]">
          Showing <span className="font-semibold text-[#029fae]">{filtered.length}</span> products
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
        {filtered.map((product) => {
          const isHovered = hoveredId === product.id;
          const inWishlist = isInWishlist(product.id);
          const disc = discount(product.price, product.currentPrice);
          return (
            <div key={product.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-square">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={product.image} alt={product.title} loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {product.status && (
                  <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow-lg ${
                    product.status === "New" ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-gradient-to-r from-rose-500 to-pink-500"
                  }`}>{product.status}</div>
                )}
                {disc && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
                    -{disc}%
                  </div>
                )}

                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 transition-all duration-500 ${
                  isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
                }`}>
                  <button onClick={() => navigate(`/product/${product.id}`)}
                    className="bg-white hover:bg-[#029fae] text-[#272343] hover:text-white p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110"
                    aria-label="Quick view">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button onClick={() => toggleWishlist(product.id)}
                    className={`p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110 ${
                      inWishlist ? "bg-rose-500 text-white" : "bg-white hover:bg-rose-500 text-[#272343] hover:text-white"
                    }`}
                    aria-label="Toggle wishlist">
                    <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
                  </button>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 transform transition-all duration-500 ${isHovered ? "translate-y-0" : "translate-y-full"}`}>
                  <button onClick={() => addToCart(product)}
                    className="w-full bg-[#029fae] hover:bg-[#027a87] text-white py-3 font-medium flex items-center justify-center gap-2 transition-colors duration-300">
                    <ShoppingCart className="w-5 h-5" /><span>Add to Cart</span>
                  </button>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <StarRating rating={product.rating} />
                  <span className="text-xs text-[#636270]">({product.reviews})</span>
                </div>
                <h4 onClick={() => navigate(`/product/${product.id}`)}
                  className="text-base lg:text-lg text-[#272343] font-semibold font-inter mb-3 line-clamp-2 group-hover:text-[#029fae] transition-colors cursor-pointer">
                  {product.title}
                </h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-xl font-bold text-[#272343] font-inter">
                      ${product.currentPrice ?? product.price}
                    </p>
                    {product.currentPrice && (
                      <span className="text-sm text-[#9a9caa] line-through font-inter">${product.price}</span>
                    )}
                  </div>
                  <button onClick={() => addToCart(product)}
                    className="lg:hidden bg-[#029fae] hover:bg-[#027a87] text-white p-2.5 rounded-lg transition-colors shadow-sm hover:shadow-md">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-[#272343] mb-2">No Products Found</h3>
          <p className="text-[#636270]">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default Product;
