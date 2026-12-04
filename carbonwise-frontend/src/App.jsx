import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import { Leaf, User, LogOut } from "lucide-react";
import api from "./api/axiosConfig";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Sell from "./pages/Sell";
import Dashboard from "./pages/Dashboard";
import ProductDetail from "./pages/ProductDetail";
import Orders from "./pages/Orders";
import RecyclerDashboard from "./pages/RecyclerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserRecycleRequest from "./pages/UserRecycleRequest";
import HowItWorks from "./pages/HowItWorks";
import ProtectedRoute from "./components/ProtectedRoute";

function Layout({ children }) {
  const location = useLocation();
  const [token, setToken] = useState(localStorage.getItem("jwtToken"));
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentToken = localStorage.getItem("jwtToken");
    setToken(currentToken);

    if (currentToken) {
      // Immediate role-based redirect check from JWT
      try {
        const payload = JSON.parse(atob(currentToken.split(".")[1]));
        const role = payload?.role;
        if (role === "ROLE_ADMIN" || role === "ADMIN") {
          navigate("/admin", { replace: true });
          return;
        } else if (role === "ROLE_RECYCLER" || role === "RECYCLER") {
          navigate("/recycler-dashboard", { replace: true });
          return;
        }
      } catch (err) {}

      // Fetch dynamic user profile
      api
        .get("/users/me")
        .then((res) => {
          const user = res.data;
          setUserData(user);
          if (user?.role === "ROLE_ADMIN" || user?.role === "ADMIN") {
            navigate("/admin", { replace: true });
          } else if (user?.role === "ROLE_RECYCLER" || user?.role === "RECYCLER") {
            navigate("/recycler-dashboard", { replace: true });
          }
        })
        .catch(() => console.error("Could not fetch user data"));
    } else {
      setUserData(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setToken(null);
    setUserData(null);
    navigate("/login");
  };

  // If logged in user is Admin or Recycler, do not show marketplace layout
  const isAdminOrRecycler = (() => {
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const role = payload?.role;
      if (
        role === "ROLE_ADMIN" ||
        role === "ADMIN" ||
        role === "ROLE_RECYCLER" ||
        role === "RECYCLER"
      ) {
        return true;
      }
    } catch (err) {}
    if (
      userData?.role === "ROLE_ADMIN" ||
      userData?.role === "ADMIN" ||
      userData?.role === "ROLE_RECYCLER" ||
      userData?.role === "RECYCLER"
    ) {
      return true;
    }
    return false;
  })();

  if (isAdminOrRecycler) {
    return null;
  }

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path) => `
    relative text-sm transition-colors py-2 flex items-center
    ${isActive(path)
      ? "text-[#143A2B] font-semibold after:content-[''] after:absolute after:-bottom-[17px] after:left-0 after:right-0 after:h-[2.5px] after:bg-[#143A2B]"
      : "text-[#5C6660] font-medium hover:text-[#143A2B]"
    }
  `;

  return (
    <div className="min-h-screen font-sans text-[#17211C] bg-[#F5F3EE] flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#F5F3EE]/95 backdrop-blur-md border-b border-[#E6E2D8] px-6 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Brand Logo & Links */}
          <div className="flex items-center space-x-10">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-8 h-8 rounded-full bg-[#143A2B] text-[#FCFBF8] flex items-center justify-center transition-transform group-hover:scale-105">
                <Leaf size={18} strokeWidth={2.2} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#143A2B]">
                Carbonwise
              </span>
            </Link>

            <nav className="hidden md:flex items-center space-x-7">
              <Link to="/" className={navLinkClass("/")}>
                Marketplace
              </Link>
              <Link to="/how-it-works" className={navLinkClass("/how-it-works")}>
                How it works
              </Link>
              <Link to="/recycle" className={navLinkClass("/recycle")}>
                Recycle
              </Link>
              {token && (
                <Link to="/orders" className={navLinkClass("/orders")}>
                  Orders & Escrow
                </Link>
              )}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3.5">
            {token ? (
              <>
                <Link
                  to="/sell"
                  className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  Sell Item
                </Link>

                {/* Dynamic Carbon Credits */}
                <div className="hidden lg:flex items-center space-x-2 bg-[#E8F0EB] text-[#143A2B] border border-[#D8E4DC] text-xs font-semibold px-3.5 py-2 rounded-full">
                  <Leaf size={14} className="text-[#237A4B]" />
                  <span>
                    Green Credit Wallet: {userData ? userData.carbonCredits : 0} kg CO2e
                  </span>
                </div>

                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 bg-white/80 hover:bg-white text-[#17211C] border border-[#E6E2D8] px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-xs hover:shadow-sm transition"
                >
                  <div className="w-6 h-6 rounded-full bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center">
                    <User size={13} />
                  </div>
                  <span>{userData ? userData.name : "Samarth"}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  title="Log out"
                  className="text-[#5C6660] hover:text-[#B9382C] p-2 rounded-full hover:bg-white/60 transition"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3 text-sm">
                <Link
                  to="/login"
                  className="text-[#143A2B] font-semibold px-4 py-2 hover:text-[#0F2D21] transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#143A2B] hover:bg-[#0F2D21] text-[#FCFBF8] font-semibold px-5 py-2 rounded-full shadow-sm transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 flex-grow w-full">
        {children}
      </main>

      {/* Global Footer */}
      <footer className="border-t border-[#E6E2D8] bg-[#F5F3EE] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#5C6660]">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-full bg-[#143A2B] text-white flex items-center justify-center">
              <Leaf size={13} />
            </div>
            <span className="font-serif font-bold text-[#143A2B] text-sm">
              Carbonwise Electronics
            </span>
            <span>© 2026. All rights reserved.</span>
          </div>

          <p className="text-center md:text-right text-[11px] text-[#5C6660] max-w-xl leading-relaxed">
            * <strong>Disclaimer:</strong> Carbon footprint metrics and avoided CO2e figures are approximate estimates calculated from standard circular economy lifecycle assessment (LCA) benchmarks, not exact values.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/recycler-dashboard"
          element={
            <ProtectedRoute allowedRoles={["ROLE_RECYCLER", "RECYCLER"]}>
              <RecyclerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ROLE_ADMIN", "ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/recycle" element={<UserRecycleRequest />} />
                <Route path="/sell" element={<Sell />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/orders" element={<Orders />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}
