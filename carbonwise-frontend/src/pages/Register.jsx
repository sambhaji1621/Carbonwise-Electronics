import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Phone, Lock, MapPin, Leaf, ChevronDown } from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
    city: "",
    pinCode: "",
    role: "USER",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setError("Please enter a valid full name (at least 2 characters).");
      return;
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!formData.city.trim() || formData.city.trim().length < 2) {
      setError("Please enter your city.");
      return;
    }
    if (!/^\d{6}$/.test(formData.pinCode.trim())) {
      setError("Please enter a valid 6-digit postal pin code.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await api.post("/auth/register", {
        ...formData,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        pinCode: formData.pinCode.trim(),
      });
      localStorage.setItem("jwtToken", response.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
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
          Join Carbonwise
        </h2>
        <p className="text-xs text-[#5C6660]">
          Create an account to trade verified tech & earn Carbon Credits.
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-xl bg-[#FDF1F0] border border-[#F2C9C5] text-xs text-[#B9382C] text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleRegister} className="space-y-4 relative z-10">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3 text-[#5C6660]" size={16} />
            <input
              name="name"
              type="text"
              required
              onChange={handleChange}
              placeholder="e.g. Samarth Deshmukh"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition"
            />
          </div>
        </div>

        {/* 10-digit Phone */}
        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-3 text-[#5C6660]" size={16} />
            <input
              name="phone"
              type="text"
              required
              onChange={handleChange}
              placeholder="10-digit mobile number"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Password (min 6 characters)
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3 text-[#5C6660]" size={16} />
            <input
              name="password"
              type="password"
              required
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
            />
          </div>
        </div>

        {/* City & PIN */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
              Locality, City
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-[#5C6660]" size={14} />
              <input
                name="city"
                type="text"
                required
                onChange={handleChange}
                placeholder="e.g. Kothrud, Pune"
                className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-xs text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
              PIN Code
            </label>
            <input
              name="pinCode"
              type="text"
              required
              maxLength={6}
              onChange={handleChange}
              placeholder="6-digit PIN"
              className="w-full px-3 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-xs text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
            />
          </div>
        </div>

        {/* Account Role */}
        <div>
          <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
            Account Type
          </label>
          <div className="relative">
            <select
              name="role"
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-xs text-[#17211C] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition appearance-none cursor-pointer"
            >
              <option value="USER">Standard User (Buy, Sell & Recycle)</option>
              <option value="RECYCLER">Certified Recycler (B2B E-Waste Intakes)</option>
            </select>
            <ChevronDown
              size={15}
              className="absolute right-3.5 top-3 text-[#5C6660] pointer-events-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-sm py-3 rounded-xl transition duration-200 shadow-sm disabled:opacity-50 mt-2"
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-xs text-[#5C6660] pt-4 border-t border-[#E6E2D8]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#143A2B] hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
