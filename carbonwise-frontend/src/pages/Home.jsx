import { useState, useEffect } from "react";
import { Leaf, Search, MapPin, ShieldCheck, ChevronDown, X, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [totalCo2e, setTotalCo2e] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedLocation, setSelectedLocation] = useState("ALL");

  // FETCH DATA FROM SPRING BOOT ON PAGE LOAD
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [productsRes, statsRes] = await Promise.all([
          api.get("/products"),
          api.get("/products/stats").catch(() => ({ data: { totalCo2eAvoided: 0 } })),
        ]);
        setProducts(productsRes.data || []);
        setTotalCo2e(statsRes.data?.totalCo2eAvoided ?? 0);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load marketplace data. Is the backend running?");
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    { label: "All Items", value: "ALL" },
    { label: "Smartphones", value: "SMARTPHONE" },
    { label: "Laptops", value: "LAPTOP" },
    { label: "Tablets", value: "TABLET" },
    { label: "Audio", value: "AUDIO" },
  ];

  // Specific Pune localities
  const defaultLocations = [
    "Kothrud, Pune",
    "Baner, Pune",
    "Viman Nagar, Pune",
    "Hinjawadi, Pune",
    "Shivajinagar, Pune",
    "Wakad, Pimpri-Chinchwad",
    "Aundh, Pune",
    "Hadapsar, Pune",
  ];

  // Dynamically extract distinct locations from live products
  const dynamicLocations = Array.from(
    new Set(
      products
        .map((p) => p.seller?.city || p.location)
        .filter(Boolean)
    )
  );

  const availableLocations = Array.from(
    new Set([...dynamicLocations, ...defaultLocations])
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      !searchTerm.trim() ||
      (product.title && product.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === "ALL" ||
      (product.category && product.category.toUpperCase() === selectedCategory);

    const matchesLocation =
      selectedLocation === "ALL" ||
      (product.seller?.city &&
        product.seller.city.toLowerCase().includes(selectedLocation.toLowerCase())) ||
      (product.location &&
        product.location.toLowerCase().includes(selectedLocation.toLowerCase())) ||
      (product.seller?.pinCode &&
        selectedLocation.includes(product.seller.pinCode));

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        {/* Left Hero Content */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs uppercase tracking-widest text-[#4A6356] font-semibold flex items-center gap-2">
            <span className="w-5 h-[1.5px] bg-[#4A6356]"></span>
            The Circular Electronics Marketplace
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#17211C] leading-[1.12] tracking-tight">
            Turn E-Waste into Impact.
            <br />
            Buy AI-Verified Electronics.
          </h1>
          <p className="text-[#5C6660] text-sm sm:text-base max-w-xl leading-relaxed">
            Great tech deserves another chapter. Shop verified. Pay protected.
            Keep it circular.
          </p>
        </div>

        {/* Right Signature Hero Card */}
        <div className="lg:col-span-5">
          <div className="bg-[#143A2B] rounded-3xl p-8 relative overflow-hidden text-[#FCFBF8] shadow-[0_12px_32px_-6px_rgba(20,58,43,0.18)]">
            <BotanicalAccent variant="dark" position="right-edge" />
            <div className="relative z-10 space-y-2.5 max-w-xs">
              <p className="text-[11px] font-semibold tracking-wider text-[#A3C4B2] uppercase">
                Less Waste. More Possibility.
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FCFBF8] tracking-tight">
                {totalCo2e.toLocaleString()} kg
              </h2>
              <p className="text-xs sm:text-sm text-[#D8E4DC] leading-relaxed">
                CO2e avoided by our community.
                <br />
                One second life at a time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Location Filter Bar */}
      <div className="space-y-3.5">
        <div className="bg-white rounded-2xl border border-[#E6E2D8] shadow-[0_4px_20px_-4px_rgba(20,58,43,0.06)] p-2 sm:p-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-2">
          {/* Search Input */}
          <div className="flex items-center flex-grow pl-3 pr-2 py-1">
            <Search size={18} className="text-[#5C6660] shrink-0 mr-3" />
            <input
              type="text"
              placeholder="Search laptops, smartphones, tablets and more..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm text-[#17211C] placeholder-[#5C6660] focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="text-[#5C6660] hover:text-[#17211C] p-1"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Location Selector Dropdown */}
          <div className="border-t md:border-t-0 md:border-l border-[#E6E2D8] px-3 py-1 flex items-center shrink-0">
            <MapPin size={15} className="text-[#237A4B] mr-2 shrink-0" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-medium text-[#17211C] focus:outline-none cursor-pointer pr-4"
            >
              <option value="ALL">All Locations</option>
              {availableLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <button
            onClick={() => {}}
            className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] text-sm font-semibold px-6 py-2.5 rounded-xl transition-all shadow-xs"
          >
            Search
          </button>
        </div>

        {/* Category Pills & Active Filter Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-1.5 rounded-full text-xs transition-all duration-150 ${
                  selectedCategory === cat.value
                    ? "bg-[#5D7A68] text-white font-semibold shadow-xs"
                    : "bg-[#EAE6DC] text-[#17211C] hover:bg-[#E0DBD0] font-medium"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {selectedLocation !== "ALL" && (
            <div className="bg-[#E8F0EB] text-[#143A2B] border border-[#D8E4DC] text-xs font-medium px-3 py-1 rounded-full flex items-center">
              <MapPin size={12} className="mr-1 text-[#237A4B]" />
              Location: {selectedLocation}
              <button
                onClick={() => setSelectedLocation("ALL")}
                className="ml-2 hover:text-[#B9382C]"
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Grid Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 pt-2 border-t border-[#E6E2D8]">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#17211C] tracking-tight">
            Good tech. Great second lives.
          </h3>
          <p className="text-[#5C6660] text-xs sm:text-sm mt-0.5">
            {filteredProducts.length} verified listings available
            {selectedLocation !== "ALL" ? ` in ${selectedLocation}` : " across all regions"}
          </p>
        </div>
        <a
          href="/how-it-works"
          className="text-xs font-semibold text-[#5C6660] hover:text-[#143A2B] flex items-center transition"
        >
          Every purchase protected by Carbonwise Escrow →
        </a>
      </div>

      {/* Dynamic Product Grid */}
      {loading ? (
        <div className="text-center py-16 font-medium text-[#237A4B] animate-pulse">
          Loading verified marketplace listings...
        </div>
      ) : error ? (
        <div className="text-center py-16 font-medium text-[#B9382C]">{error}</div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-[#FCFBF8] border border-[#E6E2D8] rounded-2xl p-12 text-center shadow-xs">
          <p className="text-base font-semibold text-[#17211C] mb-1">
            No matching products found.
          </p>
          <p className="text-xs text-[#5C6660] mb-5">
            No devices found for the current filters
            {selectedLocation !== "ALL" ? ` in ${selectedLocation}` : ""}.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("ALL");
              setSelectedLocation("ALL");
            }}
            className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold px-5 py-2 rounded-full text-xs transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] overflow-hidden hover:shadow-[0_8px_25px_-5px_rgba(20,58,43,0.09)] hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col"
            >
              {/* Product Thumbnail with AI Verified Badge */}
              <div className="relative aspect-[4/3] bg-white flex items-center justify-center p-4 border-b border-[#E6E2D8] overflow-hidden">
                <img
                  src={
                    product.imageUrl ||
                    "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&q=80"
                  }
                  alt={product.title}
                  className="object-contain h-full w-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#E6F4EC] text-[#237A4B] px-2.5 py-1 rounded-full flex items-center text-[10px] font-semibold shadow-xs">
                  <ShieldCheck size={12} className="mr-1 text-[#237A4B]" /> AI Verified
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-semibold text-sm text-[#17211C] truncate flex-grow">
                    {product.title || product.name}
                  </h4>
                  <span className="font-bold text-sm text-[#17211C] shrink-0">
                    ₹{product.price?.toLocaleString()}
                  </span>
                </div>

                <p className="text-xs text-[#5C6660] mb-4 line-clamp-2 leading-relaxed min-h-[32px]">
                  {product.description}
                </p>

                {/* Card Footer: Location & Category */}
                <div className="mt-auto pt-3 border-t border-[#E6E2D8] flex justify-between items-center text-xs text-[#5C6660]">
                  <span className="flex items-center">
                    <MapPin size={12} className="mr-1 text-[#237A4B] shrink-0" />
                    <span className="truncate max-w-[125px]">
                      {product.seller?.city || product.location || "Kothrud, Pune"}
                    </span>
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#EAE6DC] text-[#5C6660] px-2 py-0.5 rounded">
                    {product.category || "TECH"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
