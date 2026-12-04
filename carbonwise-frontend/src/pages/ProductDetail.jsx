import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Truck,
  Handshake,
  Leaf,
  Lock,
  ChevronLeft,
  User,
  Phone,
  Video,
  CheckCircle,
} from "lucide-react";
import api from "../api/axiosConfig";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState("LOCAL_QR");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const getProductPhotos = (prod) => {
    if (!prod) return [];
    if (prod.allImages && Array.isArray(prod.allImages) && prod.allImages.length > 0) {
      return prod.allImages;
    }
    if (prod.imageUrls && typeof prod.imageUrls === "string") {
      const split = prod.imageUrls.split(";").map((s) => s.trim()).filter(Boolean);
      if (split.length > 0) return split;
    }
    if (prod.imageUrl) {
      return [prod.imageUrl];
    }
    return ["https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800&q=80"];
  };

  // FETCH SINGLE PRODUCT FROM DATABASE
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError("Product not found or removed.");
      }
    };
    fetchProduct();
  }, [id]);

  // CREATE SECURE ORDER IN BACKEND
  const handleCheckout = async () => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      alert("Please log in to purchase items with Carbonwise Escrow protection.");
      navigate("/login");
      return;
    }

    if (product.status === "SOLD") {
      alert("This item has already been purchased.");
      return;
    }

    setIsProcessing(true);
    try {
      await api.post("/orders/create", {
        productId: product.id,
        deliveryType: deliveryMethod,
        amountPaid:
          deliveryMethod === "COURIER" ? product.price + 150 : product.price,
      });

      // On success, backend created the escrow. Redirect to tracking.
      navigate("/orders");
    } catch (error) {
      const errMsg =
        error.response?.data?.message ||
        (typeof error.response?.data === "string" ? error.response.data : "") ||
        "Payment/Checkout failed. Ensure you are logged in and item is active.";
      alert(errMsg);
      setIsProcessing(false);
    }
  };

  if (error)
    return (
      <div className="text-center py-20 font-semibold text-[#B9382C]">{error}</div>
    );
  if (!product)
    return (
      <div className="text-center py-20 font-semibold text-[#237A4B] animate-pulse">
        Loading product details...
      </div>
    );

  const photos = getProductPhotos(product);
  const carbonSavings =
    product.category === "LAPTOP"
      ? 250
      : product.category === "TABLET"
      ? 120
      : product.category === "AUDIO"
      ? 25
      : 52;

  return (
    <div className="space-y-6 pb-16">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-xs font-semibold text-[#5C6660] hover:text-[#143A2B] transition"
      >
        <ChevronLeft size={16} className="mr-1" /> Back to Marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Gallery, Specs & Video */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Photo Card */}
          <div className="bg-white rounded-2xl border border-[#E6E2D8] relative aspect-video flex items-center justify-center p-6 shadow-xs overflow-hidden">
            <div className="absolute top-4 left-4 bg-[#E6F4EC] text-[#237A4B] px-3 py-1 rounded-full flex items-center text-xs font-semibold shadow-xs">
              <ShieldCheck size={14} className="mr-1.5" /> AI Verified
            </div>
            <img
              src={photos[activePhotoIndex] || photos[0]}
              alt={product.title}
              className="max-h-full max-w-full object-contain mix-blend-multiply p-4"
            />
            <span className="absolute bottom-3 right-3 bg-[#143A2B] text-[#FCFBF8] text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
              Photo {activePhotoIndex + 1} of {photos.length}
            </span>
          </div>

          {/* Multiple Photos Thumbnails */}
          {photos.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {photos.map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 bg-white flex items-center justify-center shrink-0 transition-all ${
                    activePhotoIndex === idx
                      ? "border-[#143A2B] shadow-sm scale-105"
                      : "border-[#E6E2D8] hover:border-[#A8C5B3]"
                  }`}
                >
                  <img
                    src={url}
                    alt={`Thumb ${idx + 1}`}
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Optional 360 Verification Video */}
          {product.videoUrl && (
            <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#143A2B]">
                <Video size={16} />
                <span>Seller 360° Inspection Video</span>
              </div>
              <video
                src={product.videoUrl}
                controls
                className="w-full rounded-xl aspect-video bg-black"
              />
            </div>
          )}

          {/* Condition Report & Verified Hardware Details */}
          <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#17211C]">
              Condition Report & Verified Specs
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white rounded-xl border border-[#E6E2D8] p-3">
                <span className="text-[10px] text-[#5C6660] font-medium block">
                  Functional Status
                </span>
                <span className="font-semibold text-[#237A4B] flex items-center gap-1 mt-0.5">
                  <CheckCircle size={13} /> {product.functionalStatus || "VERIFIED_WORKING"}
                </span>
              </div>
              <div className="bg-white rounded-xl border border-[#E6E2D8] p-3">
                <span className="text-[10px] text-[#5C6660] font-medium block">
                  AI Scam Risk
                </span>
                <span className="font-semibold text-[#237A4B] flex items-center gap-1 mt-0.5">
                  <ShieldCheck size={13} /> {product.scamProbability1To10 || 1}/10 (Low Risk)
                </span>
              </div>
              <div className="bg-white rounded-xl border border-[#E6E2D8] p-3">
                <span className="text-[10px] text-[#5C6660] font-medium block">
                  Category
                </span>
                <span className="font-semibold text-[#17211C] uppercase mt-0.5 block">
                  {product.category || "TECH"}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#17211C] mb-1">
                Seller Description
              </h4>
              <p className="text-xs text-[#5C6660] leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout & Delivery Card */}
        <div className="lg:col-span-5 bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-7 shadow-[0_4px_20px_-4px_rgba(20,58,43,0.06)] space-y-6 sticky top-20">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#EAE6DC] text-[#5C6660] px-2 py-0.5 rounded">
                {product.category || "TECH"}
              </span>
              <span className="text-xs text-[#5C6660] flex items-center">
                <MapPin size={12} className="mr-1 text-[#237A4B]" />
                {product.seller?.city || product.location || "Kothrud, Pune"}
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#17211C] leading-snug">
              {product.title}
            </h1>
          </div>

          {/* Pricing & Impact */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-bold text-3xl sm:text-4xl text-[#17211C] font-sans">
                ₹{product.price?.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#5C6660] line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#E8F0EB] text-[#143A2B] border border-[#D8E4DC] px-3 py-1 rounded-full text-xs font-semibold">
              <Leaf size={13} className="text-[#237A4B]" />
              <span>Saves ~{carbonSavings} kg CO2e vs Buying New</span>
            </div>
          </div>

          {/* Delivery Method Options */}
          <div className="space-y-3 pt-2 border-t border-[#E6E2D8]">
            <label className="block text-xs font-semibold text-[#17211C]">
              Select Handover & Delivery Method
            </label>

            {/* Meet Locally (Free) */}
            <label
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                deliveryMethod === "LOCAL_QR"
                  ? "border-[#143A2B] bg-white ring-1 ring-[#143A2B]/20"
                  : "border-[#E6E2D8] bg-white hover:border-[#D8E4DC]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "LOCAL_QR"}
                  onChange={() => setDeliveryMethod("LOCAL_QR")}
                  className="accent-[#143A2B]"
                />
                <div>
                  <p className="font-semibold text-xs text-[#17211C]">
                    Meet Locally (Free)
                  </p>
                  <p className="text-[11px] text-[#237A4B] font-medium flex items-center mt-0.5">
                    <Leaf size={11} className="mr-1" /> 0 kg Transport Emissions
                  </p>
                </div>
              </div>
              <Handshake
                size={18}
                className={deliveryMethod === "LOCAL_QR" ? "text-[#143A2B]" : "text-[#5C6660]"}
              />
            </label>

            {/* Local Meetup Details Card (When LOCAL_QR is active) */}
            {deliveryMethod === "LOCAL_QR" && (
              <div className="bg-white rounded-xl border border-[#D8E4DC] p-4 text-xs space-y-2.5 shadow-xs">
                <div className="flex justify-between items-center border-b border-[#E6E2D8] pb-2">
                  <span className="font-semibold text-[#143A2B] flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#237A4B]" /> Meetup & Seller Handover Details
                  </span>
                  <span className="text-[10px] font-semibold bg-[#E8F0EB] text-[#143A2B] px-2 py-0.5 rounded">
                    LOCAL MEETUP
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-[#5C6660]">Seller Name:</span>
                    <p className="font-semibold text-[#17211C] flex items-center gap-1">
                      <User size={12} className="text-[#5C6660]" />
                      {product.seller?.name || "Verified Seller"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#5C6660]">Contact:</span>
                    <p className="font-semibold text-[#17211C] flex items-center gap-1">
                      <Phone size={12} className="text-[#5C6660]" />
                      {product.seller?.phone || "Available on checkout"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-[#5C6660]">Meetup Hub:</span>
                    <p className="font-semibold text-[#237A4B] flex items-center gap-1">
                      <MapPin size={12} className="text-[#237A4B]" />
                      {product.seller?.city || product.location || "Kothrud, Pune"}
                      {product.seller?.pinCode ? ` (PIN: ${product.seller.pinCode})` : ""}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#5C6660] pt-1 border-t border-[#E6E2D8] flex items-start gap-1">
                  <ShieldCheck size={13} className="text-[#237A4B] shrink-0 mt-0.5" />
                  <span>Inspect device thoroughly before releasing your Handover Code.</span>
                </p>
              </div>
            )}

            {/* Carbon-Neutral Courier */}
            <label
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                deliveryMethod === "COURIER"
                  ? "border-[#143A2B] bg-white ring-1 ring-[#143A2B]/20"
                  : "border-[#E6E2D8] bg-white hover:border-[#D8E4DC]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "COURIER"}
                  onChange={() => setDeliveryMethod("COURIER")}
                  className="accent-[#143A2B]"
                />
                <div>
                  <p className="font-semibold text-xs text-[#17211C]">
                    Carbon-Neutral Courier (+₹150)
                  </p>
                  <p className="text-[11px] text-[#5C6660]">Doorstep pickup & delivery</p>
                </div>
              </div>
              <Truck
                size={18}
                className={deliveryMethod === "COURIER" ? "text-[#143A2B]" : "text-[#5C6660]"}
              />
            </label>
          </div>

          {/* Checkout Total & CTA */}
          <div className="pt-4 border-t border-[#E6E2D8] space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-semibold text-[#5C6660]">Total to escrow</span>
              <span className="font-bold text-2xl text-[#17211C] font-sans">
                ₹{(product.price + (deliveryMethod === "COURIER" ? 150 : 0)).toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isProcessing || product.status === "SOLD"}
              className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-sm py-3.5 rounded-xl transition duration-200 shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? (
                "Processing Secure Payment..."
              ) : product.status === "SOLD" ? (
                "Item Sold"
              ) : (
                <>
                  <Lock size={15} /> Pay to Escrow
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
