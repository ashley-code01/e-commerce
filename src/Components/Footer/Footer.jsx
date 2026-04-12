import { useState } from "react";
import { Armchair, Banknote, CreditCard, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer>
      <div className="footer_top w-full border-t border-b border-[#e1e3e5] pt-[80px] pb-[60px]">
        <div className="lg:container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="logo_wrapper mb-7">
                <Link to="/" className="text-3xl text-black font-inter font-medium capitalize flex items-center gap-2">
                  <Armchair size="2rem" color="#029fae" /> Comforty
                </Link>
              </div>
              <p className="text-base text-[#636270] font-inter font-normal mb-6 max-w-[300px] leading-relaxed">
                Premium furniture designed for comfort and style. We believe every home deserves beautiful, quality pieces.
              </p>
              <div className="footer_social flex items-center gap-3">
                <Link className="p-3 rounded-full border-[#007580] inline-block border hover:bg-[#007580] hover:text-white transition-colors group">
                  <Facebook size="1.25rem" color="currentColor" className="text-[#007580] group-hover:text-white" />
                </Link>
                <Link className="p-3 inline-block hover:text-[#029fae] transition-colors">
                  <Twitter size="1.25rem" color="#007580" />
                </Link>
                <Link className="p-3 inline-block hover:text-[#029fae] transition-colors">
                  <Instagram size="1.25rem" color="#007580" />
                </Link>
                <Link className="p-3 inline-block hover:text-[#029fae] transition-colors">
                  <Youtube size="1.25rem" color="#007580" />
                </Link>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm text-[#9a9caa] font-inter font-semibold uppercase tracking-wider mb-5">Category</h3>
              <ul className="space-y-3">
                {["Sofa", "Armchair", "Wing Chair", "Desk Chair", "Wooden Chair", "Park Bench"].map((item) => (
                  <li key={item}>
                    <Link to={`/shop?category=${item.toLowerCase().replace(" ", "-")}`}
                      className="text-base text-[#272343] font-inter font-normal capitalize hover:text-[#029fae] transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm text-[#9a9caa] font-inter font-semibold uppercase tracking-wider mb-5">Support</h3>
              <ul className="space-y-3">
                {[["Help & Support", "/contact"], ["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["FAQ", "/faqs"]].map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-base text-[#272343] font-inter font-normal hover:text-[#029fae] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm text-[#9a9caa] font-inter font-semibold uppercase tracking-wider mb-5">Newsletter</h3>
              <p className="text-sm text-[#636270] font-inter mb-4 leading-relaxed">
                Subscribe for exclusive deals, new arrivals and design inspiration.
              </p>
              {subscribed ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm font-inter">
                  Thanks for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full h-[46px] border border-[#e1e3e5] rounded-xl pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all"
                  />
                  <button type="submit" className="h-[46px] bg-[#007580] hover:bg-[#029fae] text-white font-semibold rounded-xl cursor-pointer transition-colors text-sm">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="footer_bottom w-full h-[75px] flex items-center">
        <div className="lg:container mx-auto px-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#9a9caa] font-normal font-inter">
              &copy; {new Date().getFullYear()} Comforty. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#9a9caa] text-sm">
                <Banknote size="1.25rem" /> Bank Transfer
              </span>
              <span className="flex items-center gap-1.5 text-[#9a9caa] text-sm">
                <CreditCard size="1.25rem" /> Credit Card
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
