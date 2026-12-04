import { useState, useEffect } from "react";
import { User, Package, FileText, Leaf, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("listings"); // 'profile', 'listings'
  const [myListings, setMyListings] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, listingsRes] = await Promise.all([
          api.get("/users/me").catch(() => ({ data: null })),
          api.get("/products/my-listings").catch(() => ({ data: [] })),
        ]);
        setUserData(userRes.data);
        setMyListings(listingsRes.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this listing?")) return;
    try {
      await api.delete(`/products/${id}`);
      setMyListings(myListings.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete listing.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row max-w-7xl mx-auto gap-8 pb-16">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#17211C]">
            {userData ? userData.name : "User Account"}
          </h2>
          <p className="text-xs text-[#5C6660]">
            {userData ? userData.city || "Pune" : "Secure Profile"}
          </p>
        </div>

        <nav className="space-y-1.5">
          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full text-left flex items-center px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === "profile"
                ? "bg-[#E8F0EB] text-[#143A2B] border-l-4 border-[#143A2B] shadow-xs"
                : "text-[#5C6660] hover:bg-white"
            }`}
          >
            <User size={16} className="mr-3" /> My Profile
          </button>

          <button
            onClick={() => setActiveTab("listings")}
            className={`w-full text-left flex items-center px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
              activeTab === "listings"
                ? "bg-[#E8F0EB] text-[#143A2B] border-l-4 border-[#143A2B] shadow-xs"
                : "text-[#5C6660] hover:bg-white"
            }`}
          >
            <Package size={16} className="mr-3" /> My Listings
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="w-full text-left flex items-center text-[#5C6660] hover:bg-white px-4 py-2.5 rounded-xl text-xs font-semibold transition"
          >
            <FileText size={16} className="mr-3" /> My Orders & Sales
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow bg-[#FCFBF8] border border-[#E6E2D8] p-6 sm:p-8 rounded-2xl shadow-xs">
        {/* --- PROFILE TAB --- */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#17211C]">
              Personal Details
            </h2>

            {loading ? (
              <p className="text-xs text-[#237A4B] animate-pulse">Loading profile...</p>
            ) : (
              <div className="space-y-4 max-w-lg">
                <div className="border-b border-[#E6E2D8] pb-3">
                  <p className="text-[10px] font-semibold text-[#5C6660] uppercase tracking-wider mb-0.5">
                    Full Name
                  </p>
                  <p className="font-semibold text-[#17211C] text-sm">
                    {userData?.name || "Samarth"}
                  </p>
                </div>

                <div className="border-b border-[#E6E2D8] pb-3">
                  <p className="text-[10px] font-semibold text-[#5C6660] uppercase tracking-wider mb-0.5">
                    Registered Mobile
                  </p>
                  <p className="font-semibold text-[#17211C] text-sm">
                    {userData?.phone || "7498591622"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b border-[#E6E2D8] pb-3">
                  <div>
                    <p className="text-[10px] font-semibold text-[#5C6660] uppercase tracking-wider mb-0.5">
                      Locality & City
                    </p>
                    <p className="font-semibold text-[#17211C] text-sm">
                      {userData?.city || "Kothrud, Pune"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#5C6660] uppercase tracking-wider mb-0.5">
                      PIN Code
                    </p>
                    <p className="font-semibold text-[#17211C] text-sm">
                      {userData?.pinCode || "411038"}
                    </p>
                  </div>
                </div>

                {/* Lifetime Impact Card */}
                <div className="bg-[#143A2B] text-[#FCFBF8] rounded-xl p-5 shadow-xs space-y-1">
                  <p className="text-xs font-semibold text-[#A3C4B2] flex items-center gap-1.5">
                    <Leaf size={14} /> Lifetime Impact
                  </p>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    {userData?.carbonCredits || 105} kg CO2e
                  </h3>
                  <p className="text-[11px] text-[#D8E4DC]">
                    Embodied carbon emissions prevented through circular choices.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- LISTINGS TAB --- */}
        {activeTab === "listings" && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#17211C]">
              My Listed Products
            </h2>

            {loading ? (
              <p className="text-xs text-[#237A4B] animate-pulse">Loading listings...</p>
            ) : myListings.length === 0 ? (
              <p className="text-xs text-[#5C6660] italic">
                No items listed yet.
              </p>
            ) : (
              <div className="space-y-3">
                {myListings.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border border-[#E6E2D8] p-4 rounded-xl gap-3 hover:border-[#143A2B] transition"
                  >
                    <div className="flex items-center space-x-3 sm:w-1/2">
                      <div className="w-14 h-14 bg-gray-50 rounded-lg border border-[#E6E2D8] overflow-hidden flex items-center justify-center shrink-0">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title || "Product"}
                            className="w-full h-full object-cover mix-blend-multiply"
                          />
                        ) : (
                          <Package size={20} className="text-[#5C6660]" />
                        )}
                      </div>
                      <h4 className="font-semibold text-xs sm:text-sm text-[#17211C] truncate">
                        {item.title || item.name || item.description?.substring(0, 30)}
                      </h4>
                    </div>

                    <div className="font-bold text-xs sm:text-sm text-[#17211C]">
                      ₹{item.price?.toLocaleString() || "N/A"}
                    </div>

                    <div>
                      <span
                        className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                          item.status === "ACTIVE"
                            ? "bg-[#E6F4EC] text-[#237A4B]"
                            : item.status === "SOLD"
                            ? "bg-[#EAE6DC] text-[#5C6660]"
                            : "bg-[#FBF6E8] text-[#7A5A1E]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-[#B9382C] border border-[#F2C9C5] hover:bg-[#FDF1F0] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
