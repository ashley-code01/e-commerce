import { useState } from "react";
import { MoveRight, Mail, Lock, User, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../Context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      register(form.name, form.email, form.password);
      navigate("/", { replace: true });
    }, 600);
  };

  return (
    <div className="lg:container mx-auto px-4 py-[80px]">
      <div className="max-w-[520px] w-full mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl text-[#272343] font-bold font-inter mb-2">
            Create your account
          </h3>
          <p className="text-[#636270] font-inter">
            Join thousands of happy Comforty customers
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#e1e3e5] p-8">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-5 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9a9caa]" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                className="w-full h-[50px] bg-[#f0f2f3] rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9a9caa]" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
                className="w-full h-[50px] bg-[#f0f2f3] rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9a9caa]" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password (min. 6 characters)"
                className="w-full h-[50px] bg-[#f0f2f3] rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#029fae] transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[50px] bg-[#029fae] hover:bg-[#027a87] disabled:opacity-60 rounded-xl text-white font-semibold font-inter flex items-center justify-center gap-2.5 transition-all duration-300 hover:shadow-lg"
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <MoveRight className="w-5 h-5" />}
            </button>
          </form>

          <p className="text-sm text-[#636270] font-inter text-center mt-6">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-[#029fae] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
