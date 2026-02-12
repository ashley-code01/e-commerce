import { useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { ShoppingCart, Heart, Eye, Star, TrendingUp, Sparkles } from "lucide-react";

const Product = () => {
  const [active, setActive] = useState({
    id: 0,
    product: "all",
  });
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const productTitle = [
    {
      id: 0,
      title: "All Products",
      product: "all",
      icon: Sparkles,
    },
    {
      id: 1,
      title: "Newest",
      product: "newest",
      icon: Star,
    },
    {
      id: 2,
      title: "Trending",
      product: "trending",
      icon: TrendingUp,
    },
    {
      id: 3,
      title: "Best Seller",
      product: "best_seller",
      icon: Heart,
    },
  ];

  const products = [
    {
      id: 1,
      title: "Library Stool Chair",
      status: "New",
      price: 250,
      image: "/src/assets/products/product_1.png",
      currentPrice: 200,
      product: "newest",
      rating: 4.5,
      reviews: 128,
    },
    {
      id: 2,
      title: "Modern Comfort Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_2.png",
      product: "newest",
      rating: 4.8,
      reviews: 95,
    },
    {
      id: 3,
      title: "Executive Desk Chair",
      status: "New",
      price: 250,
      image: "/src/assets/products/product_3.png",
      currentPrice: 200,
      product: "newest",
      rating: 4.6,
      reviews: 203,
    },
    {
      id: 4,
      title: "Ergonomic Office Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_4.png",
      product: "newest",
      rating: 4.9,
      reviews: 312,
    },
    {
      id: 5,
      title: "Designer Lounge Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_5.png",
      product: "trending",
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 6,
      title: "Classic Wooden Chair",
      status: "New",
      price: 250,
      image: "/src/assets/products/product_6.png",
      currentPrice: 200,
      product: "trending",
      rating: 4.4,
      reviews: 89,
    },
    {
      id: 7,
      title: "Minimalist Accent Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_7.png",
      product: "trending",
      rating: 4.8,
      reviews: 267,
    },
    {
      id: 8,
      title: "Premium Leather Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_8.png",
      product: "trending",
      rating: 4.9,
      reviews: 421,
    },
    {
      id: 9,
      title: "Vintage Armchair",
      status: "New",
      price: 250,
      image: "/src/assets/products/product_1.png",
      currentPrice: 200,
      product: "best_seller",
      rating: 4.7,
      reviews: 534,
    },
    {
      id: 10,
      title: "Contemporary Swivel Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_2.png",
      product: "best_seller",
      rating: 4.8,
      reviews: 678,
    },
    {
      id: 11,
      title: "Scandinavian Style Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_3.png",
      product: "best_seller",
      rating: 4.9,
      reviews: 892,
    },
    {
      id: 12,
      title: "Plush Velvet Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_5.png",
      product: "best_seller",
      rating: 4.6,
      reviews: 445,
    },
    {
      id: 13,
      title: "Industrial Metal Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_6.png",
      product: "all",
      rating: 4.5,
      reviews: 234,
    },
    {
      id: 14,
      title: "Bohemian Rattan Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_7.png",
      product: "all",
      rating: 4.7,
      reviews: 178,
    },
    {
      id: 15,
      title: "Mid-Century Modern Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_8.png",
      product: "all",
      rating: 4.8,
      reviews: 567,
    },
    {
      id: 16,
      title: "Tufted Button Chair",
      status: "Sale",
      price: 250,
      image: "/src/assets/products/product_1.png",
      product: "all",
      rating: 4.6,
      reviews: 345,
    },
  ];

  const productFilter =
    active.product === "all"
      ? products
      : products.filter((product) => product.product === active.product);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const calculateDiscount = (price, currentPrice) => {
    if (!currentPrice) return null;
    return Math.round(((price - currentPrice) / price) * 100);
  };

  return (
    <div className="lg:container mx-auto px-4 py-12 lg:py-20">
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-12">
        <SectionTitle
          title={"Our Products"}
          textAlign={"center"}
          mb={"mb-8"}
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-6">
          {productTitle?.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() =>
                  setActive({
                    id: tab.id,
                    product: tab.product,
                  })
                }
                className={`
                  group relative px-6 py-3 rounded-xl font-medium text-sm lg:text-base
                  transition-all duration-300 flex items-center gap-2
                  ${
                    active.id === tab.id
                      ? "bg-[#029fae] text-white shadow-lg shadow-[#029fae]/30 scale-105"
                      : "bg-white text-[#636270] hover:bg-gray-50 hover:text-[#029fae] shadow-sm hover:shadow-md"
                  }
                `}
              >
                <Icon
                  className={`w-4 h-4 transition-transform duration-300 ${
                    active.id === tab.id ? "scale-110" : "group-hover:scale-110"
                  }`}
                />
                <span className="font-inter capitalize">{tab.title}</span>
                
                {/* Active indicator */}
                {active.id === tab.id && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Products count */}
        <p className="mt-6 text-sm text-[#636270]">
          Showing <span className="font-semibold text-[#029fae]">{productFilter.length}</span> products
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
        {productFilter?.map((product) => {
          const isHovered = hoveredProduct === product.id;
          const isInWishlist = wishlist.includes(product.id);
          const discount = calculateDiscount(product.price, product.currentPrice);

          return (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-square">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                />

                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Status Badge */}
                {product.status && (
                  <div
                    className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow-lg backdrop-blur-sm
                    ${
                      product.status === "New"
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                        : "bg-gradient-to-r from-rose-500 to-pink-500"
                    }`}
                  >
                    {product.status}
                  </div>
                )}

                {/* Discount Badge */}
                {discount && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
                    -{discount}%
                  </div>
                )}

                {/* Quick Action Buttons - Hidden by default, shown on hover */}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3 transition-all duration-500 ${
                    isHovered
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-75 pointer-events-none"
                  }`}
                >
                  {/* Quick View */}
                  <button
                    className="bg-white hover:bg-[#029fae] text-[#272343] hover:text-white p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110 group/btn"
                    aria-label="Quick view"
                  >
                    <Eye className="w-5 h-5" />
                  </button>

                  {/* Add to Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110 ${
                      isInWishlist
                        ? "bg-rose-500 text-white"
                        : "bg-white hover:bg-rose-500 text-[#272343] hover:text-white"
                    }`}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      className={`w-5 h-5 transition-all ${
                        isInWishlist ? "fill-white" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Add to Cart Button - Bottom, slides up on hover */}
                <div
                  className={`absolute bottom-0 left-0 right-0 transform transition-all duration-500 ${
                    isHovered ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  <button className="w-full bg-[#029fae] hover:bg-[#027a87] text-white py-3 font-medium flex items-center justify-center gap-2 transition-colors duration-300 group/cart">
                    <ShoppingCart className="w-5 h-5 group-hover/cart:animate-bounce-gentle" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#636270]">
                    ({product.reviews})
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-base lg:text-lg text-[#272343] font-semibold font-inter mb-3 line-clamp-2 group-hover:text-[#029fae] transition-colors">
                  {product.title}
                </h4>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-xl font-bold text-[#272343] font-inter">
                      ${product.currentPrice || product.price}
                    </p>
                    {product.currentPrice && (
                      <span className="text-sm text-[#9a9caa] line-through font-inter">
                        ${product.price}
                      </span>
                    )}
                  </div>

                  {/* Mobile Add to Cart Icon */}
                  <button className="lg:hidden bg-[#029fae] hover:bg-[#027a87] text-white p-2.5 rounded-lg transition-colors shadow-sm hover:shadow-md">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
      {productFilter.length >= 8 && (
        <div className="flex justify-center mt-12">
          <button className="group px-8 py-4 bg-white hover:bg-[#029fae] text-[#272343] hover:text-white border-2 border-[#029fae] rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2">
            <span>Load More Products</span>
            <div className="transform group-hover:rotate-180 transition-transform duration-500">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </button>
        </div>
      )}

      {/* Empty State */}
      {productFilter.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-[#272343] mb-2">
            No Products Found
          </h3>
          <p className="text-[#636270]">
            Try selecting a different category
          </p>
        </div>
      )}
    </div>
  );
};

export default Product;