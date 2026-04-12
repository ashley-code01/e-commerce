import { Link } from "react-router-dom";
import { Armchair, Home, ShoppingBag, ArrowLeft } from "lucide-react";

const Error = () => (
  <div className="lg:container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[70vh] text-center">
    <div className="w-32 h-32 bg-[#f0f2f3] rounded-full flex items-center justify-center mb-8">
      <Armchair className="w-16 h-16 text-[#9a9caa]" />
    </div>
    <h1 className="text-8xl font-bold text-[#029fae] font-inter mb-4">404</h1>
    <h2 className="text-3xl font-bold text-[#272343] font-inter mb-3">Page not found</h2>
    <p className="text-[#636270] font-inter max-w-md mb-10 leading-relaxed">
      Looks like this page has been moved or doesn't exist. Let's get you back somewhere familiar.
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <Link to="/" className="flex items-center gap-2 bg-[#029fae] hover:bg-[#027a87] text-white px-6 py-3 rounded-xl font-semibold font-inter transition-all hover:shadow-lg hover:scale-105">
        <Home className="w-5 h-5" /> Go Home
      </Link>
      <Link to="/shop" className="flex items-center gap-2 bg-white border border-[#e1e3e5] text-[#272343] hover:border-[#029fae] hover:text-[#029fae] px-6 py-3 rounded-xl font-semibold font-inter transition-all">
        <ShoppingBag className="w-5 h-5" /> Browse Shop
      </Link>
    </div>
  </div>
);

export default Error;
