import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, ChevronRight, ChevronLeft, Sun, Sunset, Moon, Clock, AlertCircle,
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

const CURRENT_STEP = 7;

const DAYS_OF_WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const SHIFTS = [
  { id: "morning",   label: "Morning Shift",   time: "06:00 AM - 14:00 PM", icon: Sun },
  { id: "afternoon", label: "Afternoon Shift",  time: "14:00 PM - 22:00 PM", icon: Sunset },
  { id: "night",     label: "Night Shift",      time: "22:00 PM - 06:00 AM", icon: Moon },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  // Monday-based: 0=Mon ... 6=Sun
  const day = new Date(year, month, 1).getDay();
  return (day + 6) % 7;
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function AuthNavbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">CareGhana</Link>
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

// ─── Toggle Switch ────────────────────────────────────────────────────────────
function Toggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none flex-shrink-0 ${
        enabled ? "bg-teal-600" : "bg-gray-200"
      }`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
        enabled ? "translate-x-6" : "translate-x-0"
      }`} />
    </button>
  );
}

// ─── Calendar ─────────────────────────────────────────────────────────────────
function AvailabilityCalendar({ selectedDates, onToggleDate }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const makeKey = (day) => `${viewYear}-${viewMonth + 1}-${day}`;

  // Build grid cells (nulls for empty leading slots)
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-gray-900">Available Days</h2>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <HelpCircle className="w-3.5 h-3.5" /> Select multiple
        </div>
      </div>

      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-gray-800">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevMonth}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-500"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-500"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;
          const key = makeKey(day);
          const isSelected = selectedDates.includes(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => onToggleDate(key)}
              className={`mx-auto w-9 h-9 rounded-full text-sm font-medium transition-all duration-150 ${
                isSelected
                  ? "bg-teal-700 text-white font-bold shadow-sm"
                  : "text-gray-700 hover:bg-teal-50 hover:text-teal-700"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 7: Availability Page ────────────────────────────────────────────────
export default function Step7Availability() {
  const [selectedDates, setSelectedDates] = useState(["2023-10-4", "2023-10-9", "2023-10-10", "2023-10-11", "2023-10-17"]);
  const [preferredShift, setPreferredShift] = useState("morning");
  const [emergencyAvail, setEmergencyAvail] = useState(true);
  const [onDemand, setOnDemand] = useState(false);
  const navigate = useNavigate();

  const toggleDate = (key) => {
    setSelectedDates((prev) =>
      prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]
    );
  };

  const handleSubmit = () => {
    // TODO: await api.post("/nurse/onboarding/availability", { selectedDates, preferredShift, emergencyAvail, onDemand });
    console.log("Step 7 - Availability:", { selectedDates, preferredShift, emergencyAvail, onDemand });
    navigate("/nurse/onboarding/pricing");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10">
          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Step 7: Set Your Availability
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
              Define your preferred working hours and availability status. This helps match
              you with families needing care exactly when you are ready to provide it.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-2 gap-6 items-start">

            {/* Left — Calendar */}
            <AvailabilityCalendar
              selectedDates={selectedDates}
              onToggleDate={toggleDate}
            />

            {/* Right — Shift + Work Mode */}
            <div className="space-y-5">

              {/* Preferred Shift */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-base font-bold text-gray-900 mb-4">Preferred Shift</h2>
                <div className="space-y-3">
                  {SHIFTS.map(({ id, label, time, icon: Icon }) => {
                    const isSelected = preferredShift === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPreferredShift(id)}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition-all duration-150 text-left ${
                          isSelected
                            ? "border-gray-900 bg-white"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        {/* Radio dot */}
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "border-gray-900" : "border-gray-300"
                        }`}>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-gray-900" />
                          )}
                        </div>
                        <Icon className={`w-4 h-4 flex-shrink-0 ${isSelected ? "text-gray-800" : "text-gray-400"}`} />
                        <div>
                          <p className={`text-sm font-semibold ${isSelected ? "text-gray-900" : "text-gray-600"}`}>
                            {label}
                          </p>
                          <p className="text-xs text-gray-400">{time}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Mode Preferences */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                  Work Mode Preferences
                </p>
                <div className="space-y-5">
                  {/* Emergency Availability */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">Emergency Availability</p>
                      <p className="text-xs text-gray-400 leading-relaxed mt-0.5">
                        Receive alerts for immediate, critical care requests.
                      </p>
                    </div>
                    <Toggle enabled={emergencyAvail} onToggle={() => setEmergencyAvail(p => !p)} />
                  </div>

                  <hr className="border-gray-100" />

                  {/* On-Demand Dispatch */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">On-Demand Dispatch</p>
                      <p className="text-xs text-gray-400 leading-relaxed mt-0.5">
                        Allow same-day bookings instead of only scheduled advance placements.
                      </p>
                    </div>
                    <Toggle enabled={onDemand} onToggle={() => setOnDemand(p => !p)} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/location")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back to Location
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition shadow-md"
            >
              Save &amp; Continue <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>

      <AuthFooter />
    </div>
  );
}
