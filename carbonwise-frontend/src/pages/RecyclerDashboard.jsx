import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  CheckCircle,
  Package,
  Truck,
  MapPin,
  Phone,
  User,
  LogOut,
  Calendar,
} from "lucide-react";
import api from "../api/axiosConfig";
import BotanicalAccent from "../components/BotanicalAccent";

export default function RecyclerDashboard() {
  const [tasks, setTasks] = useState({
    pending: [],
    accepted: [],
    recycled: [],
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/login");
  };

  // FETCH ALL RECYCLING TASKS
  const fetchTasks = async () => {
    try {
      const response = await api.get("/recycle/tasks");
      const data = response.data;

      setTasks({
        pending: data.filter((t) => t.status === "PENDING"),
        accepted: data.filter((t) => t.status === "ACCEPTED"),
        recycled: data.filter((t) => t.status === "RECYCLED"),
      });
      setLoading(false);
    } catch (err) {
      console.error("Error fetching recycle tasks", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ACCEPT PICKUP ACTION
  const handleAccept = async (id) => {
    try {
      await api.put(`/recycle/${id}/accept`);
      fetchTasks(); // Refresh board
    } catch (err) {
      alert("Failed to accept task.");
    }
  };

  // COMPLETE RECYCLING & CREDIT USER ACTION
  const handleComplete = async (id) => {
    if (
      !window.confirm(
        "Confirm physical recycling is complete? This will issue carbon credits to the user.",
      )
    )
      return;
    try {
      await api.put(`/recycle/${id}/complete`);
      fetchTasks(); // Refresh board
    } catch (err) {
      alert("Failed to complete recycling.");
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#F5F3EE] overflow-hidden font-sans">
      {/* Deep Forest Green Sidebar */}
      <div className="w-64 bg-[#143A2B] text-white flex flex-col justify-between flex-shrink-0 h-full relative overflow-hidden border-r border-[#235B44]">
        <BotanicalAccent variant="dark" position="bottom-right" className="opacity-20" />

        <div className="relative z-10">
          <div className="p-6 border-b border-[#235B44]">
            <div className="flex items-center space-x-2.5 mb-6">
              <div className="w-8 h-8 rounded-full bg-[#FCFBF8] text-[#143A2B] flex items-center justify-center">
                <Leaf size={18} strokeWidth={2.2} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#FCFBF8]">
                Carbonwise
              </span>
            </div>
            <p className="text-[10px] font-bold tracking-widest text-[#A3C4B2] uppercase mb-1">
              Recycling Partner
            </p>
            <h3 className="font-serif font-bold text-white text-lg leading-tight">
              EcoLoop Recovery
            </h3>
          </div>

          <nav className="p-4 space-y-1.5">
            <a
              href="#"
              className="flex items-center text-white bg-[#235B44] py-2.5 px-4 rounded-xl font-semibold text-xs shadow-xs"
            >
              <Package size={16} className="mr-3 text-[#A3C4B2]" /> Live Operations
            </a>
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
        {/* Top bar */}
        <div className="bg-[#FCFBF8] border-b border-[#E6E2D8] px-8 py-4 flex justify-between items-center flex-shrink-0">
          <span className="text-xs font-semibold text-[#5C6660]">
            Recycler operations / Pune region • CPCB Licensed
          </span>
          <span className="text-xs font-semibold text-[#237A4B] bg-[#E6F4EC] px-3 py-1 rounded-full">
            Active Hub: Hinjawadi Phase 1
          </span>
        </div>

        <div className="flex-grow overflow-auto p-8">
          <div className="mb-6">
            <h1 className="font-serif text-3xl font-bold text-[#17211C]">
              Local E-Waste Requests
            </h1>
            <p className="text-xs text-[#5C6660] mt-1">
              Accept incoming scrap intakes, coordinate logistics, and complete verified recovery.
            </p>
          </div>

          {loading ? (
            <p className="text-[#237A4B] font-semibold text-xs animate-pulse">
              Loading recycling pipeline...
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start pb-10">
              {/* PENDING COLUMN */}
              <div className="bg-[#EFECE6] p-4 rounded-2xl border border-[#E6E2D8] space-y-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-serif font-bold text-sm text-[#17211C] flex items-center">
                    <span className="w-2 h-2 bg-[#7A5A1E] mr-2 rounded-full"></span>
                    Pending Pickup
                  </h4>
                  <span className="bg-white text-[#5C6660] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#E6E2D8]">
                    {tasks.pending.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.pending.map((task) => (
                    <div
                      key={task.id}
                      className="bg-[#FCFBF8] border border-[#E6E2D8] p-4 rounded-xl shadow-xs space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs font-bold text-[#5C6660]">
                          Task #{task.id}
                        </span>
                        <span className="text-[10px] font-semibold bg-[#FBF6E8] text-[#7A5A1E] border border-[#E8DCBA] px-2 py-0.5 rounded-full">
                          Awaiting Intake
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        {task.imageUrl && (
                          <img
                            src={task.imageUrl}
                            alt={task.productName}
                            className="w-14 h-14 object-cover rounded-lg border border-[#E6E2D8] flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-xs text-[#17211C] truncate">
                            {task.productName}
                          </p>
                          {task.weightKg && (
                            <p className="text-[11px] text-[#5C6660]">
                              Est. weight: {task.weightKg} kg
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => handleAccept(task.id)}
                        className="w-full bg-[#143A2B] hover:bg-[#0F2D21] text-white font-semibold text-xs py-2.5 rounded-xl transition shadow-xs"
                      >
                        + Accept Pickup
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACCEPTED COLUMN */}
              <div className="bg-[#EFECE6] p-4 rounded-2xl border border-[#E6E2D8] space-y-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-serif font-bold text-sm text-[#143A2B] flex items-center">
                    <span className="w-2 h-2 bg-[#143A2B] mr-2 rounded-full"></span>
                    Accepted & In Transit
                  </h4>
                  <span className="bg-white text-[#143A2B] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#E6E2D8]">
                    {tasks.accepted.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.accepted.map((task) => (
                    <div
                      key={task.id}
                      className="bg-[#FCFBF8] border border-[#E6E2D8] p-4 rounded-xl shadow-xs space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs font-bold text-[#5C6660]">
                          Task #{task.id}
                        </span>
                        <span className="text-[10px] font-semibold bg-[#E8F0EB] text-[#143A2B] px-2 py-0.5 rounded-full">
                          Courier Assigned
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        {task.imageUrl && (
                          <img
                            src={task.imageUrl}
                            alt={task.productName}
                            className="w-14 h-14 object-cover rounded-lg border border-[#E6E2D8] flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-xs text-[#17211C] truncate">
                            {task.productName}
                          </p>
                          {task.weightKg && (
                            <p className="text-[11px] text-[#5C6660]">
                              Est. weight: {task.weightKg} kg
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Detailed Pickup Location & Contact Info */}
                      <div className="bg-[#FBF6E8] border border-[#E8DCBA] rounded-xl p-3 space-y-2 text-xs">
                        <div className="flex items-center text-[#7A5A1E] font-semibold">
                          <MapPin size={13} className="mr-1.5 shrink-0" />
                          <span>Pickup Address:</span>
                        </div>
                        <p className="pl-5 text-[#17211C] font-medium text-[11px]">
                          {task.user?.city
                            ? `${task.user.city}, PIN: ${task.user.pinCode || "411038"}`
                            : "Kothrud, Pune, 411038"}
                        </p>

                        <div className="flex items-center text-[#7A5A1E] font-semibold pt-1 border-t border-[#E8DCBA]">
                          <User size={13} className="mr-1.5 shrink-0" />
                          <span>Contact Person:</span>
                        </div>
                        <div className="pl-5 text-[11px] text-[#17211C]">
                          <p className="font-medium">{task.user?.name || "Samarth"}</p>
                          <p className="font-mono text-[#5C6660]">
                            {task.user?.phone || "7498591622"}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleComplete(task.id)}
                        className="w-full bg-[#237A4B] hover:bg-[#1E6840] text-white font-semibold text-xs py-2.5 rounded-xl transition shadow-xs"
                      >
                        Mark as Recycled (Credit User)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* RECYCLED COLUMN */}
              <div className="bg-[#EFECE6] p-4 rounded-2xl border border-[#E6E2D8] space-y-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-serif font-bold text-sm text-[#237A4B] flex items-center">
                    <span className="w-2 h-2 bg-[#237A4B] mr-2 rounded-full"></span>
                    Recycled & Credited
                  </h4>
                  <span className="bg-white text-[#237A4B] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#E6E2D8]">
                    {tasks.recycled.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.recycled.map((task) => (
                    <div
                      key={task.id}
                      className="bg-[#FCFBF8] border border-[#E6E2D8] p-4 rounded-xl shadow-xs opacity-90 space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs font-bold text-[#5C6660]">
                          Task #{task.id}
                        </span>
                        <span className="text-[10px] font-semibold bg-[#E6F4EC] text-[#237A4B] px-2 py-0.5 rounded-full flex items-center">
                          <CheckCircle size={11} className="mr-1" /> Credited
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        {task.imageUrl && (
                          <img
                            src={task.imageUrl}
                            alt={task.productName}
                            className="w-12 h-12 object-cover rounded-lg border border-[#E6E2D8] flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-xs text-[#17211C] truncate">
                            {task.productName}
                          </p>
                          <p className="text-[11px] font-bold text-[#237A4B] mt-0.5">
                            User credited: {task.carbonCredits || Math.round((task.weightKg || 5) * 5)} kg CO2e
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
