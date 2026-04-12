import { useState, useEffect } from "react";
import {
  Armchair, Check, Heart, Info, Menu, Search,
  ShoppingCart, User, X, ChevronDown, LogOut, Package,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { useAuth } from "../../Context/AuthContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount, wishlist } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = ["Chairs", "Tables", "Sofas", "Storage", "Lighting", "Decor"];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="navbar-wrapper">
      {/* Promo bar */}
      <div className="bg-gradient-to-r from-[#272343] via-[#2d2951] to-[#272343] relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer" />
        <div className="lg:container mx-auto px-4 h-[45px] flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Check className="w-4 h-4 text-emerald-400 animate-pulse-slow" />
            <span className="hidden sm:inline">Free shipping on all orders over</span>
            <span className="sm:hidden">Free shipping over</span>
            <span className="font-bold text-emerald-400">$50</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            <select defaultValue="eng" className="bg-transparent border border-white/20 rounded px-2 py-1 text-xs sm:text-sm text-white focus:outline-none cursor-pointer hover:bg-white/5">
              <option value="eng" className="bg-[#272343]">English</option>
              <option value="bn" className="bg-[#272343]">বাংলা</option>
            </select>
            <Link to="/faqs" className="text-xs sm:text-sm text-white/90 hover:text-white transition-colors hidden sm:inline-block">FAQs</Link>
            <Link to="/help" className="flex items-center gap-1 text-xs sm:text-sm text-white/90 hover:text-white transition-colors">
              <Info className="w-4 h-4" />
              <span className="hidden md:inline">Help</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Middle — logo, search, actions */}
      <div className={`bg-[#f0f2f3] transition-all duration-300 ${isScrolled ? "shadow-md" : ""}`}>
        <div className="lg:container mx-auto px-4 py-4 sm:py-6">
          <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-3 gap-4 items-center">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-2 sm:gap-3">
              <div className="bg-white p-2 rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105">
                <Armchair className="w-6 h-6 sm:w-8 sm:h-8 text-[#029fae]" />
              </div>
              <span className="text-xl sm:text-3xl font-bold text-[#272343] font-inter tracking-tight hidden sm:block">Comforty</span>
            </Link>

            {/* Search */}
            <div className="col-span-2 sm:col-span-1 relative">
              <form onSubmit={handleSearch} className="relative group">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for furniture..."
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className={`w-full h-11 sm:h-12 bg-white rounded-xl pl-4 pr-12 text-sm focus:outline-none transition-all duration-300 ${
                    isSearchFocused ? "ring-2 ring-[#029fae] shadow-lg" : "shadow-sm hover:shadow-md"
                  }`}
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#029fae] hover:bg-[#027a87] text-white p-2 rounded-lg transition-all duration-300 hover:scale-105">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </form>
            </div>

            {/* Action buttons */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-3 justify-end">
              <Link to="/cart" className="relative group flex items-center gap-2 bg-white hover:bg-[#029fae] text-[#272343] hover:text-white px-4 py-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md">
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium text-sm hidden lg:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#029fae] group-hover:bg-white text-white group-hover:text-[#029fae] text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center animate-bounce-subtle">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link to="/wishlist" className="relative group bg-white hover:bg-pink-50 text-[#272343] p-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md">
                <Heart className="w-5 h-5 group-hover:fill-pink-500 group-hover:text-pink-500 transition-all duration-300" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <div className="dropdown dropdown-end">
                <button tabIndex={0} className="bg-white hover:bg-[#272343] text-[#272343] hover:text-white p-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md">
                  <User className="w-5 h-5" />
                </button>
                <ul tabIndex={0} className="dropdown-content menu bg-white rounded-xl shadow-xl w-52 p-2 mt-2 border border-gray-100 z-50">
                  {isAuthenticated && (
                    <li className="px-3 py-2 border-b border-gray-100 mb-1">
                      <p className="text-xs text-[#9a9caa]">Signed in as</p>
                      <p className="text-sm font-semibold text-[#272343] truncate">{user?.name}</p>
                    </li>
                  )}
                  {isAuthenticated ? (
                    <>
                      <li><Link to="/account" className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors"><User className="w-4 h-4" /> My Account</Link></li>
                      <li><Link to="/orders" className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors"><Package className="w-4 h-4" /> Orders</Link></li>
                      <li><Link to="/wishlist" className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors"><Heart className="w-4 h-4" /> Wishlist</Link></li>
                      <div className="divider my-1"></div>
                      <li><button onClick={handleLogout} className="w-full hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors flex items-center gap-2 px-3 py-2 text-sm"><LogOut className="w-4 h-4" /> Logout</button></li>
                    </>
                  ) : (
                    <>
                      <li><Link to="/auth/login" className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors">Sign In</Link></li>
                      <li><Link to="/auth/register" className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors">Create Account</Link></li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="sm:hidden bg-white p-2.5 rounded-xl shadow-sm hover:shadow-md transition-all">
              {isMobileMenuOpen ? <X className="w-6 h-6 text-[#272343]" /> : <Menu className="w-6 h-6 text-[#272343]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className={`bg-white border-b border-gray-200 sticky top-0 z-40 transition-all duration-300 ${isScrolled ? "shadow-md" : ""} hidden sm:block`}>
        <div className="lg:container mx-auto px-4">
          <div className="flex items-center justify-between h-[75px]">
            <div className="flex items-center gap-8">
              <div className="dropdown dropdown-hover">
                <button tabIndex={0} className="flex items-center gap-2 bg-[#029fae] hover:bg-[#027a87] text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md">
                  <Menu className="w-5 h-5" /><span>Categories</span><ChevronDown className="w-4 h-4" />
                </button>
                <ul tabIndex={0} className="dropdown-content menu bg-white rounded-xl shadow-xl w-56 p-2 mt-2 border border-gray-100 z-50">
                  {categories.map((cat, i) => (
                    <li key={i}><Link to={`/shop?category=${cat.toLowerCase()}`} className="hover:bg-[#029fae] hover:text-white rounded-lg transition-colors">{cat}</Link></li>
                  ))}
                </ul>
              </div>
              <nav className="flex items-center gap-8">
                {[["/" , "Home"], ["/shop", "Shop"], ["/about", "About"], ["/contact", "Contact"]].map(([to, label]) => (
                  <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) =>
                    `text-sm font-medium transition-all duration-300 relative group ${isActive ? "text-[#029fae]" : "text-[#636270] hover:text-[#029fae]"}`
                  }>
                    {label}
                    <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#029fae] group-hover:w-full transition-all duration-300" />
                  </NavLink>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#636270]">Contact:</span>
              <a href="tel:8085550111" className="text-sm font-semibold text-[#272343] hover:text-[#029fae] transition-colors">(808) 555-0111</a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile slide-out */}
      <div
        className={`sm:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 overflow-y-auto ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-lg text-[#272343]">Menu</h3>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex gap-2">
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 flex items-center justify-center gap-2 bg-[#029fae] text-white px-4 py-3 rounded-xl font-medium relative">
                <ShoppingCart className="w-5 h-5" />Cart
                {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-white text-[#029fae] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
              </Link>
              <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center bg-pink-50 text-pink-500 p-3 rounded-xl relative">
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">{wishlist.length}</span>}
              </Link>
            </div>

            <nav className="space-y-2">
              {[["/" , "Home"], ["/shop", "Shop"], ["/about", "About"], ["/contact", "Contact"]].map(([to, label]) => (
                <NavLink key={to} to={to} end={to === "/"} onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => `block px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? "bg-[#029fae] text-white" : "text-[#272343] hover:bg-gray-100"}`}>
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-sm text-[#636270] mb-2 px-4">Categories</h4>
              {categories.map((cat, i) => (
                <Link key={i} to={`/shop?category=${cat.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-[#272343] hover:bg-gray-100 rounded-lg transition-colors">{cat}</Link>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4">
              {isAuthenticated ? (
                <>
                  <p className="px-4 text-xs text-[#9a9caa] mb-2">Signed in as <strong className="text-[#272343]">{user?.name}</strong></p>
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 rounded-xl transition-colors">
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/auth/login" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-[#272343] hover:bg-gray-100 rounded-xl transition-colors font-medium">Sign In</Link>
                  <Link to="/auth/register" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 bg-[#029fae] text-white rounded-xl transition-colors font-medium mt-1 text-center">Create Account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
