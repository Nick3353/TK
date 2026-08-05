import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, Clock, CalendarDays, Zap, ChevronRight,
} from "lucide-react";

// ─── Step definitions ─────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: "Identity",       path: "/nurse/onboarding/identity",       icon: User },
  { id: 2, label: "Verification",   path: "/nurse/onboarding/verification",   icon: ShieldCheck },
  { id: 3, label: "Qualification", path: "/nurse/onboarding/qualification", icon: GraduationCap },
  { id: 4, label: "Experience",     path: "/nurse/onboarding/experience",     icon: Briefcase },
  { id: 5, label: "Skills",         path: "/nurse/onboarding/skills",         icon: Lightbulb },
  { id: 6, label: "Location",       path: "/nurse/onboarding/location",       icon: MapPin },
  { id: 7, label: "Availability",   path: "/nurse/onboarding/availability",   icon: Calendar },
  { id: 8, label: "Pricing",        path: "/nurse/onboarding/pricing",        icon: DollarSign },
  { id: 9, label: "Bio",            path: "/nurse/onboarding/bio",            icon: FileText },
];

const CURRENT_STEP = 8;

// ─── Navbar ───────────────────────────────────────────────────────────────────
function AuthNavbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <div>
        <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">CareGhana</Link>
        <p className="text-xs text-gray-400">Step {CURRENT_STEP} of 9</p>
      </div>
      <Link to="/help" className="text-gray-500 hover:text-teal-600 transition" title="Help">
        <HelpCircle className="w-6 h-6" />
      </Link>
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function AuthFooter() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 px-8 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-gray-800">CareGhana</p>
          <p className="text-xs text-gray-400 mt-0.5">© 2024 CareGhana Nursing. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-6">
          {["Support", "Privacy Policy", "Terms of Service", "Safety Guidelines"].map((item) => (
            <Link key={item} to="#" className="text-sm text-gray-500 hover:text-teal-600 transition">{item}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function OnboardingSidebar({ currentStep }) {
  const navigate = useNavigate();
  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col py-6 px-4 sticky top-16 self-start min-h-screen">
      <div className="flex items-center gap-3 mb-6 px-1">
        <div className="w-11 h-11 rounded-full bg-teal-100 flex items-center justify-center overflow-hidden border-2 border-gray-200 flex-shrink-0">
          <User className="w-5 h-5 text-teal-500" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">Nurse Onboarding</p>
          <p className="text-xs text-gray-400">Step {currentStep} of {STEPS.length}</p>
        </div>
      </div>
      <nav className="flex flex-col gap-1 flex-1">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = step.id === currentStep;
          const isDone = step.id < currentStep;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => isDone && navigate(step.path)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition w-full text-left ${
                isActive ? "bg-teal-50 text-teal-700 border-l-4 border-teal-600"
                : isDone ? "text-gray-500 hover:bg-gray-50 cursor-pointer"
                : "text-gray-400 cursor-not-allowed"
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-teal-600" : isDone ? "text-gray-400" : "text-gray-300"}`} />
              {step.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-6 px-1">
        <Link to="/help" className="flex items-center justify-center gap-2 border border-gray-200 text-sm text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition">
          <HelpCircle className="w-4 h-4" /> Need Help?
        </Link>
      </div>
    </aside>
  );
}

// ─── Price Input ──────────────────────────────────────────────────────────────
function PriceInput({ value, onChange }) {
  return (
    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-teal-500 transition bg-white">
      <span className="px-4 py-3 text-sm font-semibold text-gray-400 border-r border-gray-200 bg-white select-none">
        GHS
      </span>
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="0.00"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none bg-white"
      />
    </div>
  );
}

// ─── Rate Card ────────────────────────────────────────────────────────────────
function RateCard({ icon: Icon, iconBg, title, value, onChange, description, isPremium = false }) {
  return (
    <div className={`relative bg-white rounded-2xl border-2 p-6 transition ${
      isPremium ? "border-teal-500" : "border-gray-100 shadow-sm"
    }`}>
      {/* Premium badge */}
      {isPremium && (
        <div className="absolute top-0 right-0 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">
          Premium
        </div>
      )}

      {/* Title row */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}>
          <Icon className="w-5 h-5 text-gray-600" />
        </div>
        <h3 className="text-base font-bold text-gray-900">{title}</h3>
      </div>

      {/* Input */}
      <PriceInput value={value} onChange={onChange} />

      {/* Description */}
      <p className="text-xs text-gray-400 leading-relaxed mt-3">{description}</p>
    </div>
  );
}

// ─── Step 8: Pricing Page ─────────────────────────────────────────────────────
export default function Step8Pricing() {
  const [hourlyRate, setHourlyRate]     = useState("");
  const [dailyRate, setDailyRate]       = useState("");
  const [weeklyRate, setWeeklyRate]     = useState("");
  const [emergencyRate, setEmergencyRate] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!hourlyRate) {
      setError("Please enter at least an hourly rate before continuing.");
      return;
    }
    setError("");
    // TODO: await api.post("/nurse/onboarding/pricing", { hourlyRate, dailyRate, weeklyRate, emergencyRate });
    console.log("Step 8 - Pricing:", { hourlyRate, dailyRate, weeklyRate, emergencyRate });
    navigate("/nurse/onboarding/bio");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10 max-w-4xl">
          {/* Heading */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Set Your Pricing Rates</h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
              Establish your base rates for various care durations. These figures help families
              understand your compensation expectations upfront.
            </p>
          </div>

          {/* Rate Cards Grid */}
          <div className="grid grid-cols-2 gap-5 mb-8">
            <RateCard
              icon={Clock}
              iconBg="bg-blue-50"
              title="Hourly Rate"
              value={hourlyRate}
              onChange={setHourlyRate}
              description="Recommended for short visits or specific tasks under 4 hours."
            />
            <RateCard
              icon={CalendarDays}
              iconBg="bg-purple-50"
              title="Daily Rate"
              value={dailyRate}
              onChange={setDailyRate}
              description="Standard block for a full 8-12 hour shift of continuous care."
            />
            <RateCard
              icon={CalendarDays}
              iconBg="bg-green-50"
              title="Weekly Rate"
              value={weeklyRate}
              onChange={setWeeklyRate}
              description="Discounted rate for families booking 5 or more consecutive days."
            />
            <RateCard
              icon={Zap}
              iconBg="bg-teal-50"
              title="Emergency Rate"
              value={emergencyRate}
              onChange={setEmergencyRate}
              description="Rate for short-notice bookings (under 12 hours) or holiday shifts."
              isPremium
            />
          </div>

          {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

          {/* Divider */}
          <hr className="border-gray-200 mb-6" />

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/availability")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-full hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2 transition shadow-md"
            >
              Save &amp; Continue
            </button>
          </div>
        </main>
      </div>

      <AuthFooter />
    </div>
  );
}
