import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, ChevronRight, Plus, Pencil, Trash2,
  Timer, LayoutGrid, ClipboardList,
} from "lucide-react";

// ─── Step definitions ─────────────────────────────────────────────────────────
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

const CURRENT_STEP = 4;

// ─── Specialization options ───────────────────────────────────────────────────
const SPECIALIZATIONS = [
  { label: "Elderly Care",    icon: "🧓" },
  { label: "Post-Surgery",    icon: "🩹" },
  { label: "Pediatrics",      icon: "👶" },
  { label: "Medication Mgt.", icon: "💊" },
  { label: "Mobility Assist", icon: "♿" },
  { label: "Dementia Care",   icon: "🧠" },
  { label: "Wound Care",      icon: "🩺" },
  { label: "Palliative Care", icon: "❤️" },
];

const EMPTY_ROLE = {
  id: Date.now(),
  title: "",
  employer: "",
  startDate: "",
  endDate: "",
  responsibilities: "",
  isCurrent: false,
};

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
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-8 px-4 sticky top-16 self-start min-h-screen">
      <div className="mb-6 px-2">
        <p className="text-sm font-bold text-gray-900">Nurse Onboarding</p>
        <p className="text-xs text-gray-400 mt-0.5">Step {currentStep} of {STEPS.length}</p>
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
      <div className="mt-8 mx-2">
        <Link to="/help" className="flex items-center justify-center gap-2 border border-gray-200 text-sm text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition">
          <HelpCircle className="w-4 h-4" /> Need Help?
        </Link>
      </div>
    </aside>
  );
}

// ─── Work Role Card ───────────────────────────────────────────────────────────
function WorkRoleCard({ role, index, onChange, onDelete }) {
  const handleField = (field, value) => {
    onChange(index, { ...role, [field]: value });
  };

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-4">
      {/* Title row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <input
            type="text"
            placeholder="Job Title  e.g., Senior Registered Nurse"
            value={role.title}
            onChange={(e) => handleField("title", e.target.value)}
            className="w-full text-base font-semibold text-gray-800 placeholder-gray-300 border-0 border-b border-gray-200 focus:outline-none focus:border-teal-500 pb-1 bg-transparent transition"
          />
          <input
            type="text"
            placeholder="Employer / Facility  e.g., Korle-Bu Teaching Hospital"
            value={role.employer}
            onChange={(e) => handleField("employer", e.target.value)}
            className="w-full text-sm text-gray-500 placeholder-gray-300 border-0 border-b border-gray-100 focus:outline-none focus:border-teal-400 pb-1 bg-transparent transition"
          />
        </div>
        <div className="flex items-center gap-2 mt-1">
          <button
            type="button"
            onClick={() => onDelete(index)}
            className="text-gray-300 hover:text-red-500 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
          <input
            type="month"
            value={role.startDate}
            onChange={(e) => handleField("startDate", e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">End Date</label>
          <input
            type="month"
            value={role.endDate}
            disabled={role.isCurrent}
            onChange={(e) => handleField("endDate", e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white disabled:opacity-40"
          />
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={role.isCurrent}
              onChange={(e) => handleField("isCurrent", e.target.checked)}
              className="w-3.5 h-3.5 accent-teal-600"
            />
            <span className="text-xs text-gray-500">Currently working here</span>
          </label>
        </div>
      </div>

      {/* Key Responsibilities */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Key Responsibilities</label>
        <textarea
          rows={3}
          placeholder="Describe your main duties and responsibilities..."
          value={role.responsibilities}
          onChange={(e) => handleField("responsibilities", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none"
        />
      </div>
    </div>
  );
}

// ─── Step 4: Experience Page ──────────────────────────────────────────────────
export default function Step4Experience() {
  const [yearsExp, setYearsExp] = useState("");
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [roles, setRoles] = useState([{ ...EMPTY_ROLE, id: 1 }]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const toggleSpec = (label) => {
    setSelectedSpecs((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const handleRoleChange = (index, updatedRole) => {
    setRoles((prev) => prev.map((r, i) => (i === index ? updatedRole : r)));
  };

  const handleAddRole = () => {
    setRoles((prev) => [...prev, { ...EMPTY_ROLE, id: Date.now() }]);
  };

  const handleDeleteRole = (index) => {
    if (roles.length === 1) return; // keep at least one
    setRoles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!yearsExp) newErrors.yearsExp = "Please enter years of experience";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    // TODO: await api.post("/nurse/onboarding/experience", { yearsExp, selectedSpecs, roles });
    console.log("Step 4 - Experience:", { yearsExp, selectedSpecs, roles });
    navigate("/nurse/onboarding/skills");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10 max-w-3xl">
          {/* Heading */}
          <div className="mb-8">
            <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-1">
              Step {CURRENT_STEP} of {STEPS.length}
            </p>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Professional Experience</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Detail your nursing background to help match you with the right families and care requirements.
            </p>
          </div>

          <div className="space-y-6">

            {/* ── Total Experience ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Timer className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-bold text-gray-900">Total Experience</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Years of Nursing Experience
                </label>
                <input
                  type="number"
                  placeholder="e.g., 5"
                  min="0"
                  max="50"
                  value={yearsExp}
                  onChange={(e) => { setYearsExp(e.target.value); setErrors({}); }}
                  className={`w-64 px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                    errors.yearsExp ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.yearsExp && <p className="text-xs text-red-500 mt-1">{errors.yearsExp}</p>}
              </div>
            </div>

            {/* ── Specializations ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-2">
                <LayoutGrid className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-bold text-gray-900">Specializations</h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Select all areas where you have formal experience or certification.
              </p>
              <div className="grid grid-cols-4 gap-3">
                {SPECIALIZATIONS.map(({ label, icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleSpec(label)}
                    className={`flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border-2 text-xs font-medium transition ${
                      selectedSpecs.includes(label)
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 bg-white text-gray-600 hover:border-teal-300"
                    }`}
                  >
                    <span className="text-2xl">{icon}</span>
                    <span className="text-center leading-tight">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Work History ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-gray-700" />
                  <h2 className="text-base font-bold text-gray-900">Work History</h2>
                </div>
                <button
                  type="button"
                  onClick={handleAddRole}
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-teal-600 transition"
                >
                  <Plus className="w-4 h-4" /> Add Role
                </button>
              </div>

              <div className="space-y-4">
                {roles.map((role, index) => (
                  <WorkRoleCard
                    key={role.id}
                    role={role}
                    index={index}
                    onChange={handleRoleChange}
                    onDelete={handleDeleteRole}
                  />
                ))}

                {/* Add another workplace */}
                <button
                  type="button"
                  onClick={handleAddRole}
                  className="w-full border-2 border-dashed border-gray-200 rounded-xl py-6 flex flex-col items-center gap-2 text-gray-400 hover:border-teal-400 hover:text-teal-500 transition"
                >
                  <ClipboardList className="w-6 h-6" />
                  <span className="text-sm font-medium">Click to add another workplace</span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/qualifications")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back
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
