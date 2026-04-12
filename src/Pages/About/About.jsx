import { Armchair, Users, Award, Globe, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const STATS = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Products" },
  { value: "50+",  label: "Brand Partners" },
  { value: "99%",  label: "Satisfaction Rate" },
];

const TEAM = [
  { name: "Elena Vasquez",  role: "Founder & CEO",        initials: "EV" },
  { name: "James Okafor",   role: "Head of Design",       initials: "JO" },
  { name: "Priya Nair",     role: "Customer Experience",  initials: "PN" },
  { name: "Lucas Schmidt",  role: "Head of Logistics",    initials: "LS" },
];

const VALUES = [
  { icon: Award,  title: "Quality First",      desc: "Every piece we sell is tested for durability, finish, and comfort before it reaches our catalogue." },
  { icon: Heart,  title: "Customer Love",      desc: "We measure success by the satisfaction of the people who live with our furniture every day." },
  { icon: Globe,  title: "Sustainability",     desc: "Responsibly sourced materials and eco-friendly packaging are non-negotiables for us, not afterthoughts." },
  { icon: Users,  title: "Community",          desc: "From designers to homeowners, we build spaces that bring people together." },
];

const About = () => (
  <div>
    {/* Hero */}
    <div className="bg-gradient-to-br from-[#f0f2f3] to-[#e8f7f8] py-20 lg:py-28">
      <div className="lg:container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
          <Armchair className="w-5 h-5 text-[#029fae]" />
          <span className="text-sm font-medium text-[#636270] font-inter">Our Story</span>
        </div>
        <h1 className="text-4xl lg:text-6xl font-bold text-[#272343] font-inter mb-6 max-w-3xl mx-auto leading-tight">
          Furniture that feels like <span className="text-[#029fae]">home</span>
        </h1>
        <p className="text-lg text-[#636270] font-inter max-w-2xl mx-auto leading-relaxed">
          Comforty was founded on a simple belief: everyone deserves a home that reflects who they are.
          We curate and craft furniture that balances beauty, comfort, and longevity.
        </p>
      </div>
    </div>

    {/* Stats */}
    <div className="bg-white py-12 border-b border-[#e1e3e5]">
      <div className="lg:container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-bold text-[#029fae] font-inter mb-1">{s.value}</p>
              <p className="text-sm text-[#636270] font-inter">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Mission */}
    <div className="py-20 lg:py-28">
      <div className="lg:container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold text-[#029fae] uppercase tracking-widest mb-3 font-inter">Our Mission</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#272343] font-inter mb-6 leading-tight">
              Making great design accessible to everyone
            </h2>
            <p className="text-[#636270] font-inter leading-relaxed mb-5">
              We started Comforty because we were frustrated by a market that forced a choice between affordability and quality.
              Flat-pack furniture that falls apart in a year, or showroom pieces priced for palaces — nothing in between.
            </p>
            <p className="text-[#636270] font-inter leading-relaxed mb-8">
              So we built direct relationships with the best manufacturers across Europe and Asia, cutting out the middlemen
              and passing those savings to you — without ever compromising on materials, construction, or finish.
            </p>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-[#029fae] hover:bg-[#027a87] text-white px-6 py-3 rounded-xl font-semibold font-inter transition-all hover:shadow-lg hover:scale-105">
              Shop the Collection <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["bg-[#f0f2f3]","bg-[#e8f7f8]","bg-[#fef3e8]","bg-[#f0f2f3]"].map((bg, i) => (
              <div key={i} className={`${bg} rounded-2xl aspect-square flex items-center justify-center`}>
                <Armchair className="w-16 h-16 text-[#029fae] opacity-40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Values */}
    <div className="bg-[#f0f2f3] py-20">
      <div className="lg:container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#029fae] uppercase tracking-widest mb-3 font-inter">What Drives Us</p>
          <h2 className="text-3xl font-bold text-[#272343] font-inter">Our core values</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#e8f7f8] rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-[#029fae]" />
              </div>
              <h3 className="text-base font-bold text-[#272343] font-inter mb-2">{title}</h3>
              <p className="text-sm text-[#636270] font-inter leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Team */}
    <div className="py-20 lg:py-28">
      <div className="lg:container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#029fae] uppercase tracking-widest mb-3 font-inter">The People Behind It</p>
          <h2 className="text-3xl font-bold text-[#272343] font-inter">Meet the team</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map(({ name, role, initials }) => (
            <div key={name} className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-[#029fae] to-[#027a87] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-md">
                <span className="text-2xl font-bold text-white font-inter">{initials}</span>
              </div>
              <h3 className="font-bold text-[#272343] font-inter">{name}</h3>
              <p className="text-sm text-[#636270] font-inter mt-1">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* CTA */}
    <div className="bg-[#272343] py-16">
      <div className="lg:container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white font-inter mb-4">Ready to transform your space?</h2>
        <p className="text-white/70 font-inter mb-8 max-w-xl mx-auto">Browse over 500 products and find the perfect piece for every room.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-[#029fae] hover:bg-[#027a87] text-white px-8 py-4 rounded-xl font-semibold font-inter transition-all hover:shadow-xl hover:scale-105">
          Explore Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  </div>
);

export default About;
