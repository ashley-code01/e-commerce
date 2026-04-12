import { useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Eye, Star, Search, SlidersHorizontal, X } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import { ALL_PRODUCTS } from "../../data/products";

const SORT_OPTIONS = [
  { value: "default",    label: "Featured" },
  { value: "price_asc",  label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating",     label: "Top Rated" },
  { value: "newest",     label: "Newest First" },
];

const PRICE_RANGES = [
  { label: "All Prices", min: 0,   max: Infinity },
  { label: "Under $200", min: 0,   max: 200 },
  { label: "$200 – $350",min: 200, max: 350 },
  { label: "Over $350",  min: 350, max: Infinity },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
    ))}
  </div>
);

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const [sort, setSort] = useState("default");
  const [priceRange, setPriceRange] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const filtered = useMemo(() => {
    let list = [...ALL_PRODUCTS];
    if (query) list = list.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()) || p.tags?.some((t) => t.includes(query.toLowerCase())));
    const { min, max } = PRICE_RANGES[priceRange];
    list = list.filter((p) => {
      const price = p.currentPrice ?? p.price;
      return price >= min && price <= max;
    });
    switch (sort) {
      case "price_asc":  list.sort((a, b) => (a.currentPrice ?? a.price) - (b.currentPrice ?? b.price)); break;
      case "price_desc": list.sort((a, b) => (b.currentPrice ?? b.price) - (a.currentPrice ?? a.price)); break;
      case "rating":     list.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }
    return list;
  }, [query, priceRange, sort]);

  const clearFilters = () => {
    setSearchParams({});
    setSort("default");
    setPriceRange(0);
  };

  const hasFilters = query || priceRange !== 0 || sort !== "default";

  return (
    <div className="lg:container mx-auto px-4 py-12 lg:py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#272343] font-inter">
            {query ? `Results for "${query}"` : "All Products"}
          </h1>
          <p className="text-[#636270] font-inter mt-1">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 bg-white border border-[#e1e3e5] px-4 py-2.5 rounded-xl text-sm font-medium text-[#272343] hover:border-[#029fae] transition-colors">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="bg-white border border-[#e1e3e5] px-4 py-2.5 rounded-xl text-sm font-inter focus:outline-none focus:ring-2 focus:ring-[#029fae]">
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Filters panel */}
      {filtersOpen && (
        <div className="bg-white border border-[#e1e3e5] rounded-2xl p-5 mb-6 flex flex-wrap gap-6 items-start">
          <div>
            <p className="text-sm font-semibold text-[#272343] mb-3 font-inter">Price Range</p>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map((range, i) => (
                <button key={i} onClick={() => setPriceRange(i)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-inter border transition-colors ${
                    priceRange === i ? "bg-[#029fae] text-white border-[#029fae]" : "border-[#e1e3e5] text-[#636270] hover:border-[#029fae]"
                  }`}>
                  {range.label}
                </button>
              ))}
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-400 hover:text-red-600 transition-colors mt-5 sm:mt-0">
              <X className="w-3 h-3" /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Search bar */}
      <div className="relative mb-8 max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9a9caa]" />
        <input
          type="text"
          defaultValue={query}
          placeholder="Search products..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const val = e.target.value.trim();
              val ? setSearchParams({ q: val }) : setSearchParams({});
            }
          }}
          className="w-full h-12 bg-white border border-[#e1e3e5] rounded-xl pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all"
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-24">
          <Search className="w-16 h-16 text-[#9a9caa] mb-4" />
          <h3 className="text-2xl font-bold text-[#272343] mb-2">No products found</h3>
          <p className="text-[#636270] mb-6">Try different keywords or clear filters.</p>
          <button onClick={clearFilters} className="bg-[#029fae] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#027a87] transition-colors">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => {
            const isHovered = hoveredId === product.id;
            const inWishlist = isInWishlist(product.id);
            const disc = product.currentPrice ? Math.round(((product.price - product.currentPrice) / product.price) * 100) : null;
            return (
              <div key={product.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative overflow-hidden bg-[#f0f2f3] aspect-square">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {product.status && (
                    <div className={`absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-semibold text-white ${product.status === "New" ? "bg-emerald-500" : "bg-rose-500"}`}>{product.status}</div>
                  )}
                  {disc && <div className="absolute top-3 right-3 bg-orange-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold">-{disc}%</div>}
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-3 transition-all duration-500 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"}`}>
                    <button onClick={() => navigate(`/product/${product.id}`)} className="bg-white hover:bg-[#029fae] text-[#272343] hover:text-white p-3 rounded-full shadow-xl transition-all hover:scale-110"><Eye className="w-5 h-5" /></button>
                    <button onClick={() => toggleWishlist(product.id)} className={`p-3 rounded-full shadow-xl transition-all hover:scale-110 ${inWishlist ? "bg-rose-500 text-white" : "bg-white hover:bg-rose-500 text-[#272343] hover:text-white"}`}><Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} /></button>
                  </div>
                  <div className={`absolute bottom-0 left-0 right-0 transition-transform duration-500 ${isHovered ? "translate-y-0" : "translate-y-full"}`}>
                    <button onClick={() => addToCart(product)} className="w-full bg-[#029fae] hover:bg-[#027a87] text-white py-3 flex items-center justify-center gap-2 font-medium transition-colors">
                      <ShoppingCart className="w-5 h-5" /> Add to Cart
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <StarRating rating={product.rating} />
                  <h4 onClick={() => navigate(`/product/${product.id}`)}
                    className="text-base font-semibold text-[#272343] font-inter mt-2 mb-2 line-clamp-2 cursor-pointer hover:text-[#029fae] transition-colors">
                    {product.title}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#272343]">${product.currentPrice ?? product.price}</span>
                      {product.currentPrice && <span className="text-sm text-[#9a9caa] line-through">${product.price}</span>}
                    </div>
                    <button onClick={() => addToCart(product)} className="lg:hidden bg-[#029fae] hover:bg-[#027a87] text-white p-2 rounded-lg transition-colors">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Shop;
