import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  ShieldAlert,
  Scale,
  CheckCircle,
  AlertTriangle,
  X,
  LogOut,
  Eye,
  Video,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  Package,
} from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("security");
  const [flaggedListings, setFlaggedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inspectListing, setInspectListing] = useState(null);
  const [inspectPhotoIndex, setInspectPhotoIndex] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/login");
  };

  // FETCH AI-FLAGGED LISTINGS
  const fetchFlaggedListings = async () => {
    try {
      const response = await api.get("/admin/flagged-products");
      setFlaggedListings(response.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching flagged items", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "security") fetchFlaggedListings();
  }, [activeTab]);

  // APPROVE LISTING ACTION
  const handleApprove = async (id) => {
    try {
      await api.put(`/admin/products/${id}/approve`);
      setFlaggedListings(flaggedListings.filter((item) => item.id !== id));
      if (inspectListing?.id === id) setInspectListing(null);
      alert("Listing approved and published to marketplace!");
    } catch (err) {
      alert("Failed to approve listing.");
    }
  };

  // REJECT LISTING ACTION
  const handleReject = async (id) => {
    if (!window.confirm("Permanently reject and delete this listing?")) return;
    try {
      await api.put(`/admin/products/${id}/reject`);
      setFlaggedListings(flaggedListings.filter((item) => item.id !== id));
      if (inspectListing?.id === id) setInspectListing(null);
      alert("Listing rejected and permanently deleted.");
    } catch (err) {
      alert("Failed to reject listing.");
    }
  };

  const getListingPhotos = (listing) => {
    if (!listing) return [];
    if (listing.allImages && Array.isArray(listing.allImages) && listing.allImages.length > 0) {
      return listing.allImages;
    }
    if (listing.imageUrls && typeof listing.imageUrls === "string") {
      const split = listing.imageUrls.split(";").map((s) => s.trim()).filter(Boolean);
      if (split.length > 0) return split;
    }
    if (listing.imageUrl) {
      return [listing.imageUrl];
    }
    return ["https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&q=80"];
  };

  return (
    <div className="flex h-screen w-full bg-[#F5F3EE] overflow-hidden font-sans">
      {/* Deep Forest Green Sidebar */}
      <div className="w-64 bg-[#143A2B] text-white flex flex-col justify-between flex-shrink-0 h-full relative overflow-hidden border-r border-[#235B44]">
        <BotanicalAccent variant="dark" position="bottom-right" className="opacity-20" />

        <div className="p-6 relative z-10">
          <div className="flex items-center space-x-2.5 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#FCFBF8] text-[#143A2B] flex items-center justify-center">
              <Leaf size={18} strokeWidth={2.2} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#FCFBF8]">
              Carbonwise
            </span>
          </div>
          <p className="text-[10px] font-bold tracking-widest text-[#A3C4B2] uppercase mb-4">
            Trust & Safety (Admin)
          </p>

          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab("security")}
              className={`w-full flex items-center py-2.5 px-4 rounded-xl text-xs font-semibold transition ${
                activeTab === "security"
                  ? "bg-[#235B44] text-white shadow-xs"
                  : "text-[#D8E4DC] hover:text-white hover:bg-[#1A4533]"
              }`}
            >
              <ShieldAlert size={16} className="mr-3 text-[#A3C4B2]" /> AI Flags Queue
              {flaggedListings.length > 0 && (
                <span className="ml-auto bg-[#B9382C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {flaggedListings.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("escrow")}
              className={`w-full flex items-center py-2.5 px-4 rounded-xl text-xs font-semibold transition ${
                activeTab === "escrow"
                  ? "bg-[#235B44] text-white shadow-xs"
                  : "text-[#D8E4DC] hover:text-white hover:bg-[#1A4533]"
              }`}
            >
              <Scale size={16} className="mr-3 text-[#A3C4B2]" /> Disputes
            </button>
          </nav>
        </div>

        <div className="p-6 border-t border-[#235B44] relative z-10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center bg-[#B9382C] hover:bg-[#A32E23] text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition shadow-xs"
          >
            <LogOut size={15} className="mr-2" /> Logout
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <div className="bg-[#FCFBF8] border-b border-[#E6E2D8] px-8 py-4 flex justify-between items-center flex-shrink-0">
          <span className="text-xs font-semibold text-[#5C6660]">
            Autonomous Security & Fraud Quarantine
          </span>
          <span className="text-xs font-semibold text-[#B9382C] bg-[#FDF1F0] border border-[#F2C9C5] px-3 py-1 rounded-full">
            {flaggedListings.length} Quarantined Items
          </span>
        </div>

        <div className="flex-grow overflow-auto p-8">
          <div className="mb-6">
            <h1 className="font-serif text-3xl font-bold text-[#17211C]">
              AI Safety Quarantine
            </h1>
            <p className="text-xs text-[#5C6660] mt-1">
              Listings flagged for high scam risk, category mismatch, counterfeit specs, or pricing anomalies.
            </p>
          </div>

          {loading ? (
            <p className="text-xs text-[#237A4B] font-semibold animate-pulse">
              Scanning quarantine records...
            </p>
          ) : flaggedListings.length === 0 ? (
            <div className="bg-[#FCFBF8] border border-[#E6E2D8] rounded-2xl p-12 text-center shadow-xs">
              <CheckCircle size={40} className="text-[#237A4B] mx-auto mb-3" />
              <p className="text-base font-semibold text-[#17211C]">
                Quarantine Queue Clean
              </p>
              <p className="text-xs text-[#5C6660] mt-1">
                Zero products currently awaiting human forensic verification.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {flaggedListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-[#FCFBF8] border border-[#E6E2D8] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs hover:border-[#143A2B] transition"
                >
                  <div className="flex items-center space-x-4 min-w-0">
                    <img
                      src={
                        listing.imageUrl ||
                        "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&q=80"
                      }
                      alt={listing.title}
                      className="w-16 h-16 rounded-xl object-contain bg-white border border-[#E6E2D8] p-1 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold text-[#5C6660]">
                          Listing #{listing.id}
                        </span>
                        <span className="bg-[#FDF1F0] text-[#B9382C] border border-[#F2C9C5] text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Risk: {listing.scamProbability1To10 || 8}/10
                        </span>
                      </div>
                      <h4 className="font-semibold text-xs sm:text-sm text-[#17211C] truncate">
                        {listing.title}
                      </h4>
                      <p className="text-[11px] text-[#5C6660] truncate max-w-md">
                        {listing.aiFraudReasoning || "Flagged for anomalous specs or non-electronics keywords."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={() => {
                        setInspectListing(listing);
                        setInspectPhotoIndex(0);
                      }}
                      className="bg-white hover:bg-gray-50 text-[#143A2B] border border-[#D8E4DC] text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow-xs"
                    >
                      <Eye size={14} /> Inspect Details
                    </button>
                    <button
                      onClick={() => handleReject(listing.id)}
                      className="bg-white hover:bg-[#FDF1F0] text-[#B9382C] border border-[#F2C9C5] text-xs font-semibold px-3.5 py-2 rounded-xl transition"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(listing.id)}
                      className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] text-xs font-semibold px-4 py-2 rounded-xl transition shadow-xs"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Forensic Inspection Modal */}
      {inspectListing && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FCFBF8] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#E6E2D8] flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-[#143A2B] text-white px-6 py-4 flex items-center justify-between relative overflow-hidden shrink-0">
              <BotanicalAccent variant="dark" position="top-right" className="opacity-15" />
              <div className="relative z-10">
                <span className="text-[10px] text-[#A3C4B2] font-semibold uppercase tracking-wider block">
                  Trust & Safety Forensic Audit
                </span>
                <h3 className="font-serif text-lg font-bold text-[#FCFBF8]">
                  {inspectListing.title}
                </h3>
              </div>
              <button
                onClick={() => setInspectListing(null)}
                className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition relative z-10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Visual Evidence (Photos & Video) */}
                <div className="md:col-span-7 space-y-4">
                  <div className="bg-white rounded-2xl border border-[#E6E2D8] aspect-video flex items-center justify-center p-4 relative overflow-hidden">
                    {(() => {
                      const photos = getListingPhotos(inspectListing);
                      return (
                        <>
                          <img
                            src={photos[inspectPhotoIndex] || photos[0]}
                            alt="Inspect item"
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                          />
                          <span className="absolute bottom-2 right-2 bg-[#143A2B] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                            Photo {inspectPhotoIndex + 1} of {photos.length}
                          </span>
                        </>
                      );
                    })()}
                  </div>

                  {/* Thumbnail Strip */}
                  {(() => {
                    const photos = getListingPhotos(inspectListing);
                    return photos.length > 1 ? (
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {photos.map((p, idx) => (
                          <button
                            key={idx}
                            onClick={() => setInspectPhotoIndex(idx)}
                            className={`w-14 h-14 rounded-lg overflow-hidden border-2 bg-white flex items-center justify-center shrink-0 ${
                              inspectPhotoIndex === idx
                                ? "border-[#143A2B]"
                                : "border-[#E6E2D8]"
                            }`}
                          >
                            <img src={p} alt="Thumb" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    ) : null;
                  })()}

                  {/* Video Inspection */}
                  {inspectListing.videoUrl && (
                    <div className="space-y-1.5">
                      <span className="text-xs font-semibold text-[#143A2B] flex items-center gap-1.5">
                        <Video size={14} /> 360° Verification Video
                      </span>
                      <video
                        src={inspectListing.videoUrl}
                        controls
                        className="w-full rounded-xl aspect-video bg-black"
                      />
                    </div>
                  )}
                </div>

                {/* AI Reasoning, Specs & Seller Info */}
                <div className="md:col-span-5 space-y-4">
                  {/* Financials */}
                  <div className="bg-white rounded-xl border border-[#E6E2D8] p-4 space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#5C6660]">Declared Price:</span>
                      <span className="font-bold text-base text-[#17211C]">
                        ₹{inspectListing.price?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#5C6660]">Category:</span>
                      <span className="font-semibold uppercase bg-[#EAE6DC] text-[#5C6660] text-[10px] px-2 py-0.5 rounded">
                        {inspectListing.category}
                      </span>
                    </div>
                  </div>

                  {/* AI Scam Assessment Box */}
                  <div className="bg-[#FDF1F0] border border-[#F2C9C5] rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between items-center border-b border-[#F2C9C5] pb-2">
                      <span className="font-bold text-[#B9382C] flex items-center gap-1.5">
                        <ShieldAlert size={15} /> AI Scam Assessment
                      </span>
                      <span className="bg-[#B9382C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Risk Score: {inspectListing.scamProbability1To10 || 8}/10
                      </span>
                    </div>
                    <p className="text-[#8B2B20] leading-relaxed">
                      <strong>Reasoning:</strong> {inspectListing.aiFraudReasoning || "Flagged for manual inspection."}
                    </p>
                    <p className="text-[#8B2B20] text-[11px]">
                      <strong>Specs:</strong> {inspectListing.hardwareSpecs || "Standard device model"}
                    </p>
                  </div>

                  {/* Seller Description */}
                  <div className="bg-white rounded-xl border border-[#E6E2D8] p-3 text-xs space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#5C6660] font-semibold">
                      Seller Description
                    </span>
                    <p className="text-[#5C6660] whitespace-pre-line leading-relaxed max-h-28 overflow-y-auto">
                      {inspectListing.description}
                    </p>
                  </div>

                  {/* Seller Profile & Hub */}
                  <div className="bg-white rounded-xl border border-[#E6E2D8] p-3 text-xs space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#5C6660] font-semibold">
                      Seller Profile & Hub
                    </span>
                    <p className="font-semibold text-[#17211C] flex items-center gap-1.5">
                      <User size={12} className="text-[#5C6660]" />
                      {inspectListing.seller?.name || "Registered User"}
                    </p>
                    <p className="text-[#5C6660] flex items-center gap-1.5">
                      <Phone size={12} className="text-[#5C6660]" />
                      {inspectListing.seller?.phone || "N/A"}
                    </p>
                    <p className="text-[#5C6660] flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#237A4B]" />
                      {inspectListing.seller?.city || "Kothrud, Pune"}{" "}
                      {inspectListing.seller?.pinCode ? `(${inspectListing.seller.pinCode})` : ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="bg-[#FCFBF8] border-t border-[#E6E2D8] p-4 flex justify-end gap-3 shrink-0">
              <button
                onClick={() => setInspectListing(null)}
                className="px-4 py-2 border border-[#E6E2D8] text-xs font-semibold text-[#5C6660] rounded-xl hover:bg-white transition"
              >
                Close
              </button>
              <button
                onClick={() => handleReject(inspectListing.id)}
                className="bg-white text-[#B9382C] border border-[#F2C9C5] hover:bg-[#FDF1F0] text-xs font-semibold px-4 py-2 rounded-xl transition"
              >
                Reject & Delete
              </button>
              <button
                onClick={() => handleApprove(inspectListing.id)}
                className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] text-xs font-semibold px-5 py-2 rounded-xl transition shadow-xs"
              >
                Approve & Publish to Marketplace →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
