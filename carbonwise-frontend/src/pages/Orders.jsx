import { useState, useEffect } from "react";
import {
  Package,
  FileText,
  ChevronLeft,
  Check,
  QrCode,
  ShieldCheck,
  Copy,
  CheckCircle,
  Truck,
  ArrowRight,
  User,
  Phone,
  MapPin,
  Clock,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function Orders() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("purchases"); // 'purchases' | 'sales'
  const [purchases, setPurchases] = useState([]);
  const [sales, setSales] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const fetchAllOrders = async () => {
    try {
      const [purchasesRes, salesRes] = await Promise.all([
        api.get("/orders/my-orders").catch(() => ({ data: [] })),
        api.get("/orders/my-sales").catch(() => ({ data: [] })),
      ]);
      setPurchases(purchasesRes.data || []);
      setSales(salesRes.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const currentList = activeTab === "purchases" ? purchases : sales;

  // Set default selected order when tab changes or data loads
  useEffect(() => {
    if (currentList.length > 0) {
      if (!selectedOrderId || !currentList.some((o) => o.id === selectedOrderId)) {
        setSelectedOrderId(currentList[0].id);
      }
    } else {
      setSelectedOrderId(null);
    }
  }, [activeTab, currentList]);

  const selectedOrder = currentList.find((o) => o.id === selectedOrderId) || null;

  // Map backend status to 4-step progress tracker
  const getProgressStep = (escrowStatus) => {
    if (escrowStatus === "RELEASED" || escrowStatus === "COMPLETED") return 4;
    if (escrowStatus === "AWAITING_HANDOVER" || escrowStatus === "IN_TRANSIT") return 3;
    if (escrowStatus === "PREPARING") return 2;
    return 1; // PAYMENT_HELD / ESCROW_FUNDED
  };

  const currentStep = selectedOrder ? getProgressStep(selectedOrder.escrowStatus || selectedOrder.status) : 1;
  const isReleased = selectedOrder?.escrowStatus === "RELEASED" || selectedOrder?.status === "RELEASED";

  // Formatted Handover Code
  const handoverCode = selectedOrder
    ? (selectedOrder.qrHash ? selectedOrder.qrHash.substring(0, 8) : String(selectedOrder.id).substring(0, 8)).toUpperCase()
    : "";

  const handleCopyCode = () => {
    if (handoverCode) {
      navigator.clipboard.writeText(`CW-${handoverCode}`);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Buyer confirms receipt directly
  const handleBuyerConfirmReceipt = async () => {
    if (!selectedOrder) return;
    const confirmed = window.confirm(
      "Have you received and tested your item? Once confirmed, the payment held in escrow will be released immediately to the seller."
    );
    if (!confirmed) return;

    try {
      setIsVerifying(true);
      const res = await api.post(`/orders/${selectedOrder.id}/release`);
      alert(res.data?.message || "Delivery confirmed! Escrow funds released to seller.");
      await fetchAllOrders();
    } catch (err) {
      const errMsg = err.response?.data?.message || err.response?.data || "Failed to release escrow funds.";
      alert(errMsg);
    } finally {
      setIsVerifying(false);
    }
  };

  // Seller verifies buyer's handover code
  const handleSellerVerifyCode = async (e) => {
    e.preventDefault();
    if (!selectedOrder || !verificationCode.trim()) {
      alert("Please enter the 8-character handover code from the buyer.");
      return;
    }

    try {
      setIsVerifying(true);
      const res = await api.post(
        `/orders/${selectedOrder.id}/verify-qr?scannedQrHash=${encodeURIComponent(verificationCode.trim())}`
      );
      alert(res.data?.message || "Handover verified! Escrow released to your account.");
      setVerificationCode("");
      await fetchAllOrders();
    } catch (err) {
      const errMsg = err.response?.data?.message || err.response?.data || "Verification failed. Please check the code.";
      alert(errMsg);
    } finally {
      setIsVerifying(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 font-semibold text-[#237A4B] animate-pulse">
        Loading secure escrow data...
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 pb-16">
      {/* Left Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#17211C]">
            Escrow Center
          </h2>
          <p className="text-xs text-[#5C6660]">
            Cryptographic payment vault
          </p>
        </div>

        {/* Tab switchers */}
        <div className="space-y-1.5">
          <button
            onClick={() => setActiveTab("purchases")}
            className={`w-full text-left flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === "purchases"
                ? "bg-[#E8F0EB] text-[#143A2B] border-l-4 border-[#143A2B] shadow-xs"
                : "text-[#5C6660] hover:bg-white"
            }`}
          >
            <span className="flex items-center gap-2">
              <Package size={15} /> My Purchases
            </span>
            <span className="bg-white/80 px-2 py-0.5 rounded-full text-[10px]">
              {purchases.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("sales")}
            className={`w-full text-left flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === "sales"
                ? "bg-[#E8F0EB] text-[#143A2B] border-l-4 border-[#143A2B] shadow-xs"
                : "text-[#5C6660] hover:bg-white"
            }`}
          >
            <span className="flex items-center gap-2">
              <QrCode size={15} /> Incoming Sales
            </span>
            <span className="bg-white/80 px-2 py-0.5 rounded-full text-[10px]">
              {sales.length}
            </span>
          </button>
        </div>

        {/* Order Selector List */}
        <div className="space-y-2 pt-2 border-t border-[#E6E2D8]">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-[#5C6660]">
            {activeTab === "purchases" ? "My Orders" : "My Sold Items"}
          </p>

          {currentList.length === 0 ? (
            <p className="text-xs text-[#5C6660] italic">
              No {activeTab} records found.
            </p>
          ) : (
            currentList.map((order) => (
              <button
                key={order.id}
                onClick={() => setSelectedOrderId(order.id)}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-2 ${
                  selectedOrderId === order.id
                    ? "bg-white border-[#143A2B] shadow-xs ring-1 ring-[#143A2B]/10"
                    : "bg-[#FCFBF8] border-[#E6E2D8] hover:border-[#D8E4DC]"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-xs text-[#17211C] truncate">
                    {order.product?.title || `Order #${order.id}`}
                  </p>
                  <p className="text-[10px] text-[#5C6660]">
                    ₹{order.amountPaid?.toLocaleString()}
                  </p>
                </div>
                <span
                  className={`text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                    order.escrowStatus === "RELEASED" || order.status === "RELEASED"
                      ? "bg-[#E6F4EC] text-[#237A4B]"
                      : "bg-[#FBF6E8] text-[#7A5A1E]"
                  }`}
                >
                  {order.escrowStatus || order.status || "HELD"}
                </span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow space-y-6">
        {selectedOrder ? (
          <div className="space-y-6">
            {/* Progress Stepper Card */}
            <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#17211C]">
                    Order #CW-{selectedOrder.id}
                  </h3>
                  <p className="text-xs text-[#5C6660]">
                    Created {new Date(selectedOrder.createdAt || Date.now()).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      isReleased
                        ? "bg-[#E6F4EC] text-[#237A4B]"
                        : "bg-[#FBF6E8] text-[#7A5A1E] border border-[#E8DCBA]"
                    }`}
                  >
                    {isReleased ? "✓ Escrow Released" : "🔒 Payment Held in Escrow"}
                  </span>
                </div>
              </div>

              {/* 4-Step Progress Dots */}
              <div className="pt-2">
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  {[
                    { label: "1. Payment Held", step: 1 },
                    { label: "2. Order Preparing", step: 2 },
                    { label: "3. Handover / Meetup", step: 3 },
                    { label: "4. Escrow Released", step: 4 },
                  ].map((s) => (
                    <div key={s.step} className="space-y-2">
                      <div className="flex items-center">
                        <div
                          className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-[11px] font-bold transition ${
                            currentStep >= s.step
                              ? "bg-[#143A2B] text-white"
                              : "bg-[#E6E2D8] text-[#5C6660]"
                          }`}
                        >
                          {currentStep > s.step ? "✓" : s.step}
                        </div>
                      </div>
                      <p
                        className={`text-[11px] font-semibold ${
                          currentStep >= s.step ? "text-[#143A2B]" : "text-[#8A948E]"
                        }`}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2-Column Details & Handover Pass */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Order Summary Card */}
              <div className="lg:col-span-6 bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 shadow-xs space-y-4">
                <h4 className="font-serif text-base font-bold text-[#17211C]">
                  Order Details
                </h4>

                <div className="flex items-center space-x-4 bg-white rounded-xl p-3 border border-[#E6E2D8]">
                  <img
                    src={
                      selectedOrder.product?.imageUrl ||
                      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&q=80"
                    }
                    alt="Product"
                    className="w-16 h-16 rounded-lg object-contain mix-blend-multiply bg-gray-50"
                  />
                  <div className="min-w-0">
                    <h5 className="font-semibold text-xs text-[#17211C] truncate">
                      {selectedOrder.product?.title || "Electronics Device"}
                    </h5>
                    <p className="text-xs font-bold text-[#17211C] mt-0.5">
                      ₹{selectedOrder.amountPaid?.toLocaleString()}
                    </p>
                    <span className="text-[10px] text-[#237A4B] font-medium">
                      Protected by Carbonwise Vault
                    </span>
                  </div>
                </div>

                {/* Delivery & Counterparty Details */}
                <div className="space-y-2 text-xs text-[#5C6660]">
                  <div className="flex justify-between py-1.5 border-b border-[#E6E2D8]">
                    <span>Delivery Method:</span>
                    <span className="font-semibold text-[#17211C]">
                      {selectedOrder.deliveryType || "LOCAL_QR (In-Person Handover)"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E6E2D8]">
                    <span>{activeTab === "purchases" ? "Seller" : "Buyer"}:</span>
                    <span className="font-semibold text-[#17211C]">
                      {activeTab === "purchases"
                        ? selectedOrder.product?.seller?.name || "Verified Seller"
                        : selectedOrder.buyer?.name || "Verified Buyer"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span>Contact:</span>
                    <span className="font-semibold text-[#17211C]">
                      {activeTab === "purchases"
                        ? selectedOrder.product?.seller?.phone || "Available on meetup"
                        : selectedOrder.buyer?.phone || "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Handover Pass / Verification Card */}
              <div className="lg:col-span-6 bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 shadow-xs text-center space-y-4">
                {activeTab === "purchases" ? (
                  /* BUYER VIEW: QR & Code */
                  <>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#17211C]">
                        Local Handover Pass
                      </h4>
                      <p className="text-xs text-[#5C6660] mt-0.5">
                        Show this QR or 8-character code to the seller after inspecting the device.
                      </p>
                    </div>

                    {/* QR Code Container */}
                    <div className="w-44 h-44 mx-auto bg-white p-3 rounded-2xl border border-[#E6E2D8] shadow-xs flex items-center justify-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=CW-${handoverCode}`}
                        alt="Handover QR Code"
                        className="w-full h-full"
                      />
                    </div>

                    {/* 8-character Code with Copy */}
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-mono text-sm font-bold bg-[#E8F0EB] text-[#143A2B] px-3.5 py-1.5 rounded-lg border border-[#D8E4DC]">
                        CW-{handoverCode}
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="text-xs text-[#5C6660] hover:text-[#143A2B] flex items-center gap-1 border border-[#E6E2D8] px-2.5 py-1.5 rounded-lg bg-white"
                      >
                        <Copy size={13} />
                        <span>{copiedCode ? "Copied!" : "Copy"}</span>
                      </button>
                    </div>

                    {/* Action */}
                    {isReleased ? (
                      <div className="bg-[#E6F4EC] text-[#237A4B] text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5">
                        <CheckCircle size={15} /> Funds Released & Received. Order Completed!
                      </div>
                    ) : (
                      <button
                        onClick={handleBuyerConfirmReceipt}
                        disabled={isVerifying}
                        className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold text-xs py-3 rounded-xl transition duration-200 disabled:opacity-50"
                      >
                        {isVerifying ? "Releasing Escrow..." : "Confirm Item Received & Release Escrow →"}
                      </button>
                    )}
                  </>
                ) : (
                  /* SELLER VIEW: Input buyer's code */
                  <>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#17211C]">
                        Seller Escrow Claim
                      </h4>
                      <p className="text-xs text-[#5C6660] mt-0.5">
                        Enter the buyer's 8-character handover code to claim your payout.
                      </p>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E6E2D8] p-4 text-left space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#5C6660]">Payout Amount:</span>
                        <span className="font-bold text-base text-[#17211C]">
                          ₹{selectedOrder.amountPaid?.toLocaleString()}
                        </span>
                      </div>

                      {isReleased ? (
                        <div className="bg-[#E6F4EC] text-[#237A4B] text-xs font-semibold p-3 rounded-lg flex items-center gap-2">
                          <CheckCircle size={16} /> Payment released to your account.
                        </div>
                      ) : (
                        <form onSubmit={handleSellerVerifyCode} className="space-y-3 pt-1">
                          <div>
                            <label className="block text-xs font-semibold text-[#17211C] mb-1">
                              Buyer Handover Code (8 characters)
                            </label>
                            <input
                              type="text"
                              value={verificationCode}
                              onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                              placeholder="e.g. CW-A1B2C3D4 or A1B2C3D4"
                              maxLength={15}
                              required
                              className="w-full px-3 py-2 rounded-xl border border-[#DDD8CC] text-xs font-mono font-bold uppercase focus:ring-2 focus:ring-[#143A2B]/20 focus:border-[#143A2B] outline-none"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isVerifying || !verificationCode.trim()}
                            className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-white text-xs font-semibold py-2.5 rounded-xl transition disabled:opacity-50"
                          >
                            {isVerifying ? "Verifying Handover..." : "Verify Code & Claim Escrow Funds →"}
                          </button>
                        </form>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
