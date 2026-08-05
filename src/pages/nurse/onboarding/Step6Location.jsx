import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, Search, Crosshair, ChevronRight,
} from "lucide-react";

const STEPS = [
  { id: 1, label: "Identity",       path: "/nurse/onboarding/identity",       icon: User },
  { id: 2, label: "Verification",   path: "/nurse/onboarding/verification",   icon: ShieldCheck },
  { id: 3, label: "Qualifications", path: "/nurse/onboarding/qualification", icon: GraduationCap },
  { id: 4, label: "Experience",     path: "/nurse/onboarding/experience",     icon: Briefcase },
  { id: 5, label: "Skills",         path: "/nurse/onboarding/skills",         icon: Lightbulb },
  { id: 6, label: "Location",       path: "/nurse/onboarding/location",       icon: MapPin },
  { id: 7, label: "Availability",   path: "/nurse/onboarding/availability",   icon: Calendar },
  { id: 8, label: "Pricing",        path: "/nurse/onboarding/pricing",        icon: DollarSign },
  { id: 9, label: "Bio",            path: "/nurse/onboarding/bio",            icon: FileText },
];

const CURRENT_STEP = 6;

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

function OnboardingSidebar({ currentStep }) {
  const navigate = useNavigate();
  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col py-8 px-5 sticky top-16 self-start min-h-screen">
      <div className="mb-6">
        <p className="text-xl font-bold text-gray-900 leading-tight">Dignified<br />Care</p>
        <div className="mt-3">
          <p className="text-sm font-bold text-gray-700">Nurse Onboarding</p>
          <p className="text-xs text-gray-400 mt-0.5">Step {currentStep} of {STEPS.length}</p>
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
      <div className="mt-8">
        <Link to="/help" className="block text-center border border-gray-200 text-sm text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition">
          Need Help?
        </Link>
      </div>
    </aside>
  );
}

function MapDisplay({ selectedArea }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ minHeight: "380px" }}>
      <iframe
        title="Location Map"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.2500%2C5.5200%2C-0.1500%2C5.6200&layer=mapnik&marker=5.5600%2C-0.2050"
        className="w-full border-0"
        style={{ minHeight: "380px" }}
      />
      <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-md px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
          <MapPin className="w-4 h-4 text-gray-500" />
        </div>
        <div>
          <p className="text-xs text-gray-400 font-medium">Selected Area</p>
          <p className="text-sm font-semibold text-gray-800">{selectedArea || "No location selected"}</p>
        </div>
      </div>
    </div>
  );
}

export default function Step6Location() {
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedArea, setSelectedArea] = useState("Accra Metropolitan Area");
  const [willingToTravel, setWillingToTravel] = useState(true);
  const [travelDistance, setTravelDistance] = useState(25);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleUseGPS = () => {
    setGpsLoading(true);
    setGpsError("");
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser.");
      setGpsLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setSelectedArea("Accra Metropolitan Area");
        setLocationSearch("Accra Metropolitan Area");
        setGpsLoading(false);
      },
      () => {
        setGpsError("Unable to retrieve your location. Please enter manually.");
        setGpsLoading(false);
      }
    );
  };

  const handleSearchChange = (e) => {
    setLocationSearch(e.target.value);
    if (e.target.value.trim()) setSelectedArea(e.target.value);
    setError("");
  };

  const handleSubmit = () => {
    if (!selectedArea) {
      setError("Please enter or select your location before continuing.");
      return;
    }
    // TODO: await api.post("/nurse/onboarding/location", { selectedArea, willingToTravel, travelDistance });
    console.log("Step 6 - Location:", { selectedArea, willingToTravel, travelDistance });
    navigate("/nurse/onboarding/availability");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />
      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />
        <main className="flex-1 px-10 py-10">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Where are you located?</h1>
            <p className="text-sm text-gray-500">Providing your location helps us match you with families in your area.</p>
          </div>

          <div className="grid grid-cols-2 gap-6 items-start">
            {/* Left */}
            <div className="space-y-4">
              {/* Current Location Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Current Location</p>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your city or neighborhood..."
                    value={locationSearch}
                    onChange={handleSearchChange}
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400 font-medium">OR</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>
                <button
                  type="button"
                  onClick={handleUseGPS}
                  disabled={gpsLoading}
                  className="w-full flex items-center justify-center gap-2 border border-gray-200 bg-gray-50 hover:bg-teal-50 hover:border-teal-300 text-sm font-semibold text-gray-700 hover:text-teal-700 py-3 rounded-xl transition disabled:opacity-50"
                >
                  <Crosshair className="w-4 h-4" />
                  {gpsLoading ? "Detecting location..." : "Use Current GPS Location"}
                </button>
                {gpsError && <p className="text-xs text-red-500 mt-2">{gpsError}</p>}
              </div>

              {/* Willing to Travel Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-base font-bold text-gray-900">Willing to travel</p>
                    <p className="text-xs text-gray-500 mt-0.5 max-w-xs">Are you open to assignments outside your immediate area?</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWillingToTravel((prev) => !prev)}
                    className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none flex-shrink-0 ${willingToTravel ? "bg-teal-600" : "bg-gray-200"}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${willingToTravel ? "translate-x-6" : "translate-x-0"}`} />
                  </button>
                </div>
                {willingToTravel && (
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-700">Maximum Travel Distance</p>
                      <p className="text-base font-bold text-teal-600">{travelDistance} km</p>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={50}
                      step={5}
                      value={travelDistance}
                      onChange={(e) => setTravelDistance(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-400">5 km</span>
                      <span className="text-xs text-gray-400">50+ km</span>
                    </div>
                  </div>
                )}
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>

            {/* Right — Map */}
            <MapDisplay selectedArea={selectedArea} />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/skills")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition shadow-md"
            >
              Continue to Availability <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
      <AuthFooter />
    </div>
  );
}
