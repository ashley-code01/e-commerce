import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare } from "lucide-react";

const CONTACT_INFO = [
  { icon: Phone,    title: "Phone",    value: "(808) 555-0111",        sub: "Mon–Fri, 9am–6pm EST" },
  { icon: Mail,     title: "Email",    value: "hello@comforty.com",    sub: "We reply within 24 hours" },
  { icon: MapPin,   title: "Showroom", value: "42 Design St, NY 10001",sub: "By appointment" },
  { icon: Clock,    title: "Hours",    value: "Mon–Fri: 9am – 6pm",    sub: "Sat: 10am – 4pm" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#f0f2f3] to-[#e8f7f8] py-16 lg:py-24">
        <div className="lg:container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <MessageSquare className="w-5 h-5 text-[#029fae]" />
            <span className="text-sm font-medium text-[#636270] font-inter">Get In Touch</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#272343] font-inter mb-4">
            We'd love to hear from you
          </h1>
          <p className="text-[#636270] font-inter max-w-xl mx-auto text-lg">
            Questions about a product, your order, or just want to say hello? Our team is here for you.
          </p>
        </div>
      </div>

      {/* Contact cards */}
      <div className="lg:container mx-auto px-4 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {CONTACT_INFO.map(({ icon: Icon, title, value, sub }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e1e3e5] hover:shadow-md hover:border-[#029fae] transition-all group">
              <div className="w-11 h-11 bg-[#e8f7f8] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#029fae] transition-colors">
                <Icon className="w-5 h-5 text-[#029fae] group-hover:text-white transition-colors" />
              </div>
              <p className="text-xs font-semibold text-[#9a9caa] uppercase tracking-wider font-inter mb-1">{title}</p>
              <p className="text-sm font-bold text-[#272343] font-inter mb-1">{value}</p>
              <p className="text-xs text-[#9a9caa] font-inter">{sub}</p>
            </div>
          ))}
        </div>

        {/* Form + FAQ */}
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-[#272343] font-inter mb-6">Send us a message</h2>
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-[#272343] font-inter mb-2">Message sent!</h3>
                <p className="text-[#636270] font-inter">
                  Thanks, {form.name.split(" ")[0]}. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#272343] font-inter mb-2">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your name"
                      className="w-full h-12 border border-[#e1e3e5] rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all font-inter" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#272343] font-inter mb-2">Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
                      className="w-full h-12 border border-[#e1e3e5] rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all font-inter" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#272343] font-inter mb-2">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}
                    className="w-full h-12 border border-[#e1e3e5] rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all font-inter bg-white">
                    <option value="">Select a topic…</option>
                    <option value="order">Order / Delivery</option>
                    <option value="return">Returns & Refunds</option>
                    <option value="product">Product Question</option>
                    <option value="trade">Trade / Bulk Orders</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#272343] font-inter mb-2">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us how we can help…"
                    className="w-full border border-[#e1e3e5] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all font-inter resize-none" />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full h-12 bg-[#029fae] hover:bg-[#027a87] disabled:opacity-60 text-white font-semibold font-inter rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-lg">
                  {loading ? "Sending…" : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#272343] font-inter mb-6">Common questions</h2>
            <div className="space-y-4">
              {[
                { q: "How long does delivery take?", a: "Standard delivery is 5–7 business days. Express options are available at checkout." },
                { q: "Can I return a product?", a: "Yes — we offer a 30-day no-questions-asked return policy on all items in original condition." },
                { q: "Do you offer trade discounts?", a: "We have a trade programme for interior designers and architects. Contact us with your credentials." },
                { q: "Is assembly included?", a: "White-glove assembly is available in most major cities for an additional fee. Select at checkout." },
              ].map(({ q, a }) => (
                <details key={q} className="group bg-white border border-[#e1e3e5] rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-semibold text-sm text-[#272343] font-inter list-none">
                    {q}
                    <span className="text-[#029fae] group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="px-5 pb-4 text-sm text-[#636270] font-inter leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
