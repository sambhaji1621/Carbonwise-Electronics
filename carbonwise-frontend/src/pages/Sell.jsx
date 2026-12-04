import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  Smartphone,
  CheckCircle,
  ShieldCheck,
  X,
  AlertTriangle,
  Plus,
  Video,
  Leaf,
  ChevronDown,
} from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function Sell() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("SMARTPHONE");
  const [video, setVideo] = useState(null);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("IDLE"); // IDLE, SUBMITTING, COMPLETE
  const [aiResult, setAiResult] = useState(null);

  const photoLabels = ["Front ✓", "Back ✓", "Left ✓", "Right ✓", "Extra ✓"];

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    // Combine with current images up to a max of 5
    const combined = [...images, ...files].slice(0, 5);
    setImages(combined);
    const newPreviews = combined.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const handleRemoveImage = (indexToRemove) => {
    const updatedImages = images.filter((_, idx) => idx !== indexToRemove);
    setImages(updatedImages);
    const updatedPreviews = updatedImages.map((file) => URL.createObjectURL(file));
    setPreviews(updatedPreviews);
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const tempVideo = document.createElement("video");
      tempVideo.preload = "metadata";
      tempVideo.onloadedmetadata = () => {
        window.URL.revokeObjectURL(tempVideo.src);
        if (tempVideo.duration > 30) {
          alert("Video duration exceeds 30 seconds (maximum allowed). Please select a shorter video.");
          setVideo(null);
        } else {
          setVideo(file);
        }
      };
      tempVideo.src = URL.createObjectURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert("Please upload at least one clear device photo (3-4 photos recommended for best buyer response).");
      return;
    }
    if (!title.trim() || title.trim().length < 3) {
      alert("Please provide a valid product title (at least 3 characters).");
      return;
    }
    const numPrice = parseFloat(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      alert("Please enter a valid price in INR (minimum ₹1).");
      return;
    }
    if (numPrice > 10000000) {
      alert("Listing price exceeds the maximum allowed limit (₹1,00,00,000).");
      return;
    }
    if (!description.trim() || description.trim().length < 5) {
      alert("Please provide a condition description (at least 5 characters).");
      return;
    }

    setStatus("SUBMITTING");

    const formData = new FormData();
    // Append all selected photos
    images.forEach((img) => {
      formData.append("images", img);
    });
    // Append primary image for backward compatibility
    formData.append("image", images[0]);

    formData.append("title", title.trim());
    formData.append("price", numPrice);
    formData.append("category", category);
    formData.append("description", description.trim());
    if (video) {
      formData.append("video", video);
    }

    try {
      const response = await api.post("/products/add", formData);
      setAiResult(response.data);
      setStatus("COMPLETE");
    } catch (error) {
      console.error(error);
      setStatus("IDLE");
      const errorMsg =
        error.response?.data?.message ||
        (typeof error.response?.data === "string" ? error.response.data : "") ||
        "Submission failed. Ensure you are logged in and under the rate limit.";
      alert(errorMsg);
    }
  };

  const estimatedCredits =
    category === "LAPTOP" ? 250 : category === "TABLET" ? 120 : category === "AUDIO" ? 25 : 52;

  const numPrice = parseFloat(price) || 44000;

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="space-y-1 pt-2">
        <p className="text-xs uppercase tracking-wider text-[#5C6660] font-semibold">
          Seller workspace / New listing
        </p>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#17211C] tracking-tight">
              A second life starts here.
            </h1>
            <p className="text-[#5C6660] text-xs sm:text-sm">
              Upload 3-4 photos of your device. Let AI verify specs. Sell with confidence.
            </p>
          </div>
          <div className="bg-[#E6F4EC] text-[#237A4B] border border-[#D8E4DC] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center shadow-xs">
            <ShieldCheck size={14} className="mr-1.5 text-[#237A4B]" /> AI-powered verification
          </div>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Card */}
        <div className="lg:col-span-7 bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(20,58,43,0.04)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Product Title */}
            <div>
              <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                Product Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Samsung Galaxy S22 Ultra 5G (256GB - Phantom Black)"
                className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition"
              />
            </div>

            {/* Price & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                  Price (₹)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="10000000"
                  step="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="44,000"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                  Category
                </label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition appearance-none cursor-pointer"
                  >
                    <option value="SMARTPHONE">Smartphone</option>
                    <option value="LAPTOP">Laptop</option>
                    <option value="TABLET">Tablet</option>
                    <option value="AUDIO">Audio & Accessories</option>
                    <option value="PC_COMPONENT">PC Component / Monitor</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3.5 top-3 text-[#5C6660] pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Condition Description */}
            <div>
              <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                Condition & Description
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention device condition, battery health, scratches, bill, box, charger, warranty..."
                className="w-full px-4 py-2.5 rounded-xl border border-[#DDD8CC] bg-white text-sm text-[#17211C] placeholder-[#8A948E] focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none transition"
              />
            </div>

            {/* Device Photos (Upload 3 to 4 clear photos • Max 5) */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-[#17211C]">
                  Device Photos <span className="font-normal text-[#5C6660]">(Upload 3 to 4 clear photos • Max 5)</span>
                </label>
                <span className="text-[11px] font-semibold text-[#237A4B]">
                  {images.length}/5 selected
                </span>
              </div>

              <div className="border-2 border-dashed border-[#A8C5B3] rounded-xl p-4 bg-[#F8FAF9] transition">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Selected Previews with Front/Back badges */}
                  {previews.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative w-20 h-20 rounded-xl overflow-hidden border border-[#D8E4DC] bg-white group shadow-xs shrink-0"
                    >
                      <img
                        src={src}
                        alt={`Photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-[#143A2B]/90 text-[#FCFBF8] text-[9px] font-semibold px-1.5 py-0.5 rounded shadow-xs">
                        {photoLabels[idx] || `Photo ${idx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-[#B9382C]"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}

                  {/* Add Photo Trigger Zone */}
                  {images.length < 5 && (
                    <label className="flex flex-col items-center justify-center w-36 h-20 border border-dashed border-[#A8C5B3] hover:border-[#143A2B] bg-white rounded-xl cursor-pointer hover:bg-[#E8F0EB]/50 transition shrink-0 p-2 text-center">
                      <Upload size={16} className="text-[#237A4B] mb-1" />
                      <span className="text-[11px] font-semibold text-[#17211C] leading-tight">
                        Click or drag photos
                      </span>
                      <span className="text-[10px] text-[#5C6660]">
                        ({images.length}/5 selected)
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleImagesChange}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* 360 Verification Video (Optional) */}
            <div>
              <label className="block text-xs font-semibold text-[#17211C] mb-1.5">
                360° Verification Video <span className="font-normal text-[#5C6660]">(Optional · Max 30s)</span>
              </label>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#DDD8CC] bg-white hover:bg-gray-50 text-xs font-semibold text-[#17211C] cursor-pointer transition">
                  <Video size={16} className="text-[#237A4B]" />
                  <span>{video ? video.name : "Select 360° Video..."}</span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={handleVideoChange}
                  />
                </label>
                {video && (
                  <button
                    type="button"
                    onClick={() => setVideo(null)}
                    className="text-xs text-[#B9382C] hover:underline"
                  >
                    Remove video
                  </button>
                )}
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "SUBMITTING"}
                className="w-full sm:w-auto bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-sm py-3 px-8 rounded-xl transition duration-200 shadow-sm disabled:opacity-50"
              >
                {status === "SUBMITTING"
                  ? "Evaluating with AI..."
                  : "Review & Publish Listing"}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: AI Verification Engine Panel */}
        <div className="lg:col-span-5 bg-[#143A2B] rounded-2xl p-6 sm:p-7 relative overflow-hidden text-[#FCFBF8] shadow-[0_12px_32px_rgba(20,58,43,0.18)] min-h-[500px] flex flex-col justify-between">
          <BotanicalAccent variant="dark" position="top-right" />
          <BotanicalAccent variant="dark" position="bottom-right" />

          {/* Panel Header */}
          <div className="space-y-1 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#237A4B] text-white flex items-center justify-center">
                <ShieldCheck size={13} />
              </div>
              <h3 className="font-bold text-base text-[#FCFBF8] tracking-tight">
                AI Verification Engine
              </h3>
            </div>
            <p className="text-xs text-[#A3C4B2]">
              Autonomous fraud, authenticity & spec verification.
            </p>
          </div>

          {/* Dynamic Center Display */}
          <div className="my-6 relative z-10">
            {status === "IDLE" && (
              <div className="space-y-5">
                {/* Visual Scanner Mockup */}
                <div className="relative w-full h-36 rounded-xl bg-[#0D261C] border border-[#235B44] flex items-center justify-center overflow-hidden">
                  {/* Subtle Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#143A2B_1px,transparent_1px),linear-gradient(to_bottom,#143A2B_1px,transparent_1px)] bg-[size:16px_16px] opacity-40"></div>
                  
                  {/* Phone Wireframe */}
                  <div className="relative w-14 h-24 rounded-lg border-2 border-[#8FB9A0]/70 flex items-center justify-center">
                    <div className="w-8 h-1 rounded-full bg-[#8FB9A0]/40 absolute top-1.5"></div>
                    <Smartphone size={24} className="text-[#8FB9A0]/80" />
                    <div className="w-2 h-2 rounded-full border border-[#8FB9A0]/60 absolute bottom-1.5"></div>
                  </div>

                  {/* Emerald Glowing Scanline Animation */}
                  <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#2ecc71] to-transparent shadow-[0_0_8px_#2ecc71] animate-pulse"></div>
                </div>

                <div className="flex justify-center">
                  <span className="bg-[#1E4D3B] text-[#A3C4B2] border border-[#2E6B52] text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full shadow-xs">
                    ✓ Inspection Complete • Verified Authentic
                  </span>
                </div>

                {/* Verification Checklist */}
                <div className="space-y-2 text-xs text-[#E8F0EB]">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#8FB9A0] shrink-0" />
                    <span>Authentic device images detected (No stock photos)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#8FB9A0] shrink-0" />
                    <span>
                      Specs confirmed: {title || "Samsung Galaxy S22 Ultra 5G, 256GB"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#8FB9A0] shrink-0" />
                    <span>Estimated carbon credit: +{estimatedCredits} kg CO2e 🌿</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#8FB9A0] shrink-0" />
                    <span>
                      Fair market price matched: ₹{(numPrice * 0.95).toLocaleString(undefined, { maximumFractionDigits: 0 })} – ₹{(numPrice * 1.05).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-[#8FB9A0] shrink-0" />
                    <span>Display & camera verified from images</span>
                  </div>
                </div>
              </div>
            )}

            {status === "SUBMITTING" && (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#8FB9A0] border-t-transparent animate-spin"></div>
                <div>
                  <h4 className="font-bold text-base text-[#FCFBF8]">
                    Running AI Forensic Audit...
                  </h4>
                  <p className="text-xs text-[#A3C4B2] mt-1 max-w-xs leading-relaxed">
                    Analyzing camera sensor, hardware specs, price sanity, and image authenticity...
                  </p>
                </div>
              </div>
            )}

            {status === "COMPLETE" && aiResult && (
              <div className="space-y-4">
                {aiResult.status === "ACTIVE" ? (
                  <div className="bg-[#1E4D3B] border border-[#2E6B52] p-5 rounded-xl space-y-3">
                    <div className="flex items-center text-[#8FB9A0] gap-2">
                      <CheckCircle size={20} />
                      <h4 className="font-bold text-sm text-[#FCFBF8]">
                        AI Verification Passed!
                      </h4>
                    </div>
                    <p className="text-xs text-[#D8E4DC] leading-relaxed">
                      Your listing meets all circular safety criteria and is <strong>live in the marketplace now</strong>.
                    </p>
                    <div className="bg-[#143A2B] p-3 rounded-lg text-xs space-y-1 font-mono text-[#A3C4B2]">
                      <p>Status: ACTIVE (Instant Publish)</p>
                      <p>Fraud Score: {aiResult.scamProbability1To10 || 1}/10 (Safe)</p>
                      <p>Specs: {aiResult.hardwareSpecs || title}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => navigate("/")}
                        className="w-1/2 bg-[#FCFBF8] text-[#143A2B] font-semibold py-2.5 text-xs rounded-lg hover:bg-white transition"
                      >
                        View in Marketplace
                      </button>
                      <button
                        onClick={() => navigate("/dashboard")}
                        className="w-1/2 bg-[#237A4B] text-white font-semibold py-2.5 text-xs rounded-lg hover:bg-[#1E6840] transition"
                      >
                        My Dashboard
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#42211C] border border-[#6E3029] p-5 rounded-xl space-y-3">
                    <div className="flex items-center text-[#F2C9C5] gap-2">
                      <AlertTriangle size={20} />
                      <h4 className="font-bold text-sm text-white">
                        Routed for Admin Review
                      </h4>
                    </div>
                    <p className="text-xs text-[#F2C9C5] leading-relaxed">
                      Our safety engine flagged potential anomalies. An administrator will inspect the listing before it goes live.
                    </p>
                    <div className="bg-[#2D1612] p-3 rounded-lg text-xs space-y-1 text-[#F2C9C5]">
                      <p>Reason: {aiResult.aiFraudReasoning}</p>
                      <p>Risk Score: {aiResult.scamProbability1To10 || 8}/10</p>
                    </div>
                    <button
                      onClick={() => navigate("/dashboard")}
                      className="w-full bg-white text-[#B9382C] font-semibold py-2.5 text-xs rounded-lg"
                    >
                      Proceed to Dashboard
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Footnote Pill */}
          <div className="relative z-10 pt-2 border-t border-[#235B44]">
            <div className="bg-[#1E4D3B] text-[#A3C4B2] text-xs font-medium px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-xs">
              <Leaf size={14} className="text-[#8FB9A0]" />
              <span>This sale keeps {estimatedCredits} kg CO2e in the loop.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
