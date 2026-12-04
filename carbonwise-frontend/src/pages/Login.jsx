import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Phone, Lock, Leaf } from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await api.post("/auth/login", {
        phone: phone.trim(),
        password,
      });

      const token = response.data.token;
      localStorage.setItem("jwtToken", token);

      // Route based on role: Admin to /admin, Recycler to /recycler-dashboard, Users to /
      let targetPath = "/";
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const role = payload?.role;
        if (role === "ROLE_ADMIN" || role === "ADMIN") {
          targetPath = "/admin";
        } else if (role === "ROLE_RECYCLER" || role === "RECYCLER") {
          targetPath = "/recycler-dashboard";
        }
      } catch (err) {}

      navigate(targetPath);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-[#FCFBF8] rounded-3xl border border-[#E6E2D8] p-8 sm:p-10 shadow-[0_8px_30px_rgba(20,58,43,0.06)] relative overflow-hidden">
      <BotanicalAccent variant="light" position="top-right" className="opacity-15" />

      {/* Header */}
      <div className="text-center space-y-2 mb-8 relative z-10">
        <div className="w-10 h-10 rounded-full bg-[#143A2B] text-white flex items-center justify-center mx-auto mb-3 shadow-xs">
          <Leaf size={20} />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#17211C] tracking-tight">
          Welcome Back
        </h2>
        <p className="text-xs text-[#5C6660]">
          Log in to access your listings, orders, and wallet.
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-xl bg-[#FDF1F0] border border-[#F2C9C5] text-xs text-[#B9382C] text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4 relative z-10">
        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Registered Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-3 text-[#5C6660]" size={16} />
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3 text-[#5C6660]" size={16} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-sm py-3 rounded-xl transition duration-200 shadow-sm disabled:opacity-50 mt-2"
        >
          {isSubmitting ? "Authenticating..." : "Login to Carbonwise"}
        </button>

        <p className="text-center text-xs text-[#5C6660] pt-4 border-t border-[#E6E2D8]">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-[#143A2B] hover:underline">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
