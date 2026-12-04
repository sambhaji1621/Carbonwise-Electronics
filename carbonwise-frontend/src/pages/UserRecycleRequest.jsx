import { useState, useEffect } from "react";
import {
  Leaf,
  Package,
  CheckCircle,
  Award,
  Upload,
  Camera,
  MapPin,
  User,
  Phone,
  Edit2,
  X,
} from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function UserRecycleRequest() {
  const [formData, setFormData] = useState({
    productName: "Broken Dell Monitor, Dead HP Printer",
    weightKg: "8.5",
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [customAddress, setCustomAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api
      .get("/users/me")
      .then((res) => {
        setUserData(res.data);
        if (res.data?.city) {
          setCustomAddress(
            `${res.data.city}${res.data.pinCode ? `, ${res.data.pinCode}` : ""}`
          );
        }
      })
      .catch(() => {});
  }, []);

  const quickChips = [
    { label: "Monitor", icon: "🖥️" },
    { label: "Printer", icon: "🖨️" },
    { label: "Laptop", icon: "💻" },
    { label: "Smartphone", icon: "📱" },
    { label: "Cables / Accs", icon: "🔌" },
  ];

  const handleChipClick = (label) => {
    if (!formData.productName.trim()) {
      setFormData({ ...formData, productName: label });
    } else if (!formData.productName.includes(label)) {
      setFormData({
        ...formData,
        productName: `${formData.productName}, ${label}`,
      });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const weightNum = parseFloat(formData.weightKg) || 8.5;
  const minCredits = Math.max(5, Math.round(weightNum * 2));
  const maxCredits = Math.max(15, Math.round(weightNum * 5));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.productName.trim() || formData.productName.trim().length < 3) {
      alert("Please provide a valid device description (at least 3 characters).");
      return;
    }
    const weight = parseFloat(formData.weightKg);
    if (isNaN(weight) || weight <= 0) {
      alert("Estimated weight must be a positive number greater than 0 kg.");
      return;
    }
    if (weight > 1000) {
      alert("Estimated weight cannot exceed 1000 kg.");
      return;
    }
    if (!image) {
      alert("Device photo is mandatory for pickup verification.");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append("productName", formData.productName.trim());
      data.append("weightKg", weight);
      data.append("image", image);
      await api.post("/recycle/submit", data);
      setSubmitted(true);
    } catch (err) {
      const msg =
        err.response?.data || "Failed to submit request. Please verify inputs and login.";
      alert(typeof msg === "string" ? msg : "Failed to submit request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#E6F4EC] text-[#237A4B] flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle size={36} />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#17211C]">
          Pickup Requested!
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6660] max-w-md mx-auto leading-relaxed">
          A certified recycling partner will contact you shortly to coordinate doorstep collection. Once physically weighed and processed, your Carbon Credits will be added to your wallet automatically.
        </p>
        <button
          onClick={() => (window.location.href = "/")}
          className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold px-8 py-3 rounded-full text-xs transition"
        >
          Return to Marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      {/* Breadcrumb & Header */}
      <div className="space-y-1 pt-2">
        <p className="text-xs uppercase tracking-wider text-[#5C6660] font-semibold">
          Recycle / Schedule an E-Waste Pickup
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#17211C] tracking-tight">
          Schedule an E-Waste Pickup.
        </h1>
        <p className="text-[#5C6660] text-xs sm:text-sm">
          Turn your completely dead or broken electronics into Carbon Credits. Our partners collect directly from your address.
        </p>
      </div>

      {/* 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Card */}
        <div className="lg:col-span-7 bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(20,58,43,0.04)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Device Description */}
            <div>
              <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                Device Description
              </label>
              <input
                type="text"
                required
                value={formData.productName}
                onChange={(e) =>
                  setFormData({ ...formData, productName: e.target.value })
                }
                placeholder="e.g. Broken Dell Monitor, Dead HP Printer"
                className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition"
              />

              {/* Quick suggestion chips */}
              <div className="flex flex-wrap gap-2 mt-2.5">
                {quickChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => handleChipClick(chip.label)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#D8E4DC] bg-white hover:bg-[#E8F0EB] text-[#143A2B] text-xs font-medium transition"
                  >
                    <span>{chip.icon}</span>
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Weight (kg) with Synced Slider */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-[#17211C]">
                  Estimated Weight (kg)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0.1"
                    max="1000"
                    step="0.1"
                    value={formData.weightKg}
                    onChange={(e) =>
                      setFormData({ ...formData, weightKg: e.target.value })
                    }
                    className="w-16 px-2 py-1 rounded-lg border border-[#DDD8CC] bg-white text-xs font-mono font-bold text-right text-[#17211C] focus:outline-none"
                  />
                  <span className="text-xs text-[#5C6660]">kg</span>
                </div>
              </div>

              {/* Styled Range Slider */}
              <div className="pt-1">
                <input
                  type="range"
                  min="0.5"
                  max="50"
                  step="0.5"
                  value={Math.min(50, weightNum)}
                  onChange={(e) =>
                    setFormData({ ...formData, weightKg: e.target.value })
                  }
                  className="w-full h-2 bg-[#E6E2D8] rounded-lg appearance-none cursor-pointer accent-[#143A2B]"
                />
              </div>
            </div>

            {/* Device Photo Dropzone */}
            <div>
              <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                Device Photo
              </label>
              <div className="border-2 border-dashed border-[#A8C5B3] rounded-xl p-4 bg-[#F8FAF9] transition hover:bg-[#F0F5F2]">
                {imagePreview ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-14 h-14 rounded-lg object-cover border border-[#D8E4DC]"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#17211C]">
                          Device photo attached
                        </p>
                        <p className="text-[11px] text-[#237A4B] font-medium">
                          (1 photo ready for courier)
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImage(null);
                        setImagePreview(null);
                      }}
                      className="text-xs text-[#B9382C] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center py-4 cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center mb-2">
                      <Camera size={20} />
                    </div>
                    <span className="text-xs font-semibold text-[#17211C]">
                      Click to upload device photo
                    </span>
                    <span className="text-[11px] text-[#5C6660] mt-0.5">
                      Required for recycler inspection & pickup
                    </span>
                    <input
                      type="file"
                      required
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Pickup Address & Contact */}
            <div className="rounded-xl border border-[#E6E2D8] bg-white p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-[#17211C]">
                  Pickup Address & Contact
                </span>
                <button
                  type="button"
                  onClick={() => setIsEditingAddress(!isEditingAddress)}
                  className="text-xs text-[#5C6660] hover:text-[#143A2B] flex items-center gap-1"
                >
                  <Edit2 size={12} />
                  <span>{isEditingAddress ? "Done" : "Edit"}</span>
                </button>
              </div>

              {isEditingAddress ? (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    placeholder="Enter full pickup address and PIN code"
                    className="w-full px-3 py-1.5 rounded-lg border border-[#DDD8CC] text-xs text-[#17211C] focus:outline-none"
                  />
                </div>
              ) : (
                <div className="text-xs text-[#5C6660] space-y-1">
                  <p className="font-medium text-[#17211C]">
                    {customAddress || userData?.city || "Kothrud, Pune, 411038"}
                  </p>
                  <p>
                    {userData?.name || "Samarth"} • {userData?.phone || "7498591622"}
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-sm py-3.5 rounded-xl transition duration-200 shadow-sm disabled:opacity-50"
            >
              {isSubmitting ? "Submitting Pickup Request..." : "Schedule Pickup & Earn Credits"}
            </button>
          </form>
        </div>

        {/* Right Column: Estimated Recovery Impact Card */}
        <div className="lg:col-span-5 bg-[#143A2B] rounded-2xl p-6 sm:p-7 relative overflow-hidden text-[#FCFBF8] shadow-[0_12px_32px_rgba(20,58,43,0.18)] min-h-[500px] flex flex-col justify-between">
          <BotanicalAccent variant="dark" position="top-right" />
          <BotanicalAccent variant="dark" position="bottom-right" />

          {/* Impact Header */}
          <div className="relative z-10 text-center space-y-1">
            <p className="text-[11px] font-semibold tracking-widest text-[#A3C4B2] uppercase flex items-center justify-center gap-2">
              <Leaf size={12} /> Estimated Recovery Impact <Leaf size={12} />
            </p>
          </div>

          {/* Big Live Dynamic Stat */}
          <div className="my-6 text-center space-y-1 relative z-10">
            <div className="inline-flex items-center gap-2 text-[#8FB9A0] justify-center">
              <Leaf size={22} />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FCFBF8]">
                Earn +{minCredits} to +{maxCredits} kg CO2e
              </h2>
            </div>
            <p className="text-xs text-[#D8E4DC] max-w-xs mx-auto">
              Credits credited to your Green Credit Wallet upon physical processing.
            </p>
          </div>

          {/* Impact Highlights Checklist */}
          <div className="space-y-3 text-xs text-[#E8F0EB] relative z-10">
            <div className="flex items-start gap-2.5">
              <Leaf size={15} className="text-[#8FB9A0] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Materials safely recovered:</p>
                <p className="text-[11px] text-[#A3C4B2]">
                  Copper, Aluminum, Plastics, Precious Metals
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Leaf size={15} className="text-[#8FB9A0] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Prevented from landfill leaching:</p>
                <p className="text-[11px] text-[#A3C4B2]">
                  Lead, Mercury, Cadmium
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Leaf size={15} className="text-[#8FB9A0] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Diverted into circular manufacturing</p>
              </div>
            </div>
          </div>

          {/* Certified Partner Badge */}
          <div className="mt-6 pt-5 border-t border-[#235B44] relative z-10 space-y-4">
            <div className="rounded-xl border border-[#235B44] bg-[#1E4D3B]/70 p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#143A2B] text-[#8FB9A0] border border-[#235B44] flex items-center justify-center shrink-0">
                <Award size={18} />
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#FCFBF8]">Certified Partner:</p>
                <p className="text-[11px] text-[#A3C4B2]">
                  EcoLoop Recovery • CPCB Licensed Recycler
                </p>
              </div>
            </div>

            <p className="text-[11px] text-center text-[#A3C4B2]/80">
              24,850 kg diverted by our Pune community so far.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
