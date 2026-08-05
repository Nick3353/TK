import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, ChevronRight, Check, Plus, Home,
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

const CURRENT_STEP = 5;

// ─── Data ─────────────────────────────────────────────────────────────────────
const CLINICAL_SERVICES = [
  "Medication Admin",
  "Wound Dressing",
  "Vitals Monitoring",
  "IV Therapy",
  "Catheter Care",
  "PEG Feeding",
  "Palliative Care",
  "Oxygen Therapy",
  "Diabetic Care",
  "Post-Op Care",
];

const INTERPERSONAL_SKILLS = [
  "Communication",
  "Patience",
  "Conflict Resolution",
  "Family Counseling",
  "Active Listening",
  "Empathy",
  "Time Management",
];

const EQUIPMENT_LIST = [
  { id: "oxygen", label: "Oxygen Concentrator", desc: "Setup and flow rate management" },
  { id: "suction", label: "Suction Machine", desc: "Airway clearance and cleaning" },
  { id: "hoist", label: "Patient Hoist / Lift", desc: "Safe transfer protocols" },
  { id: "nebulizer", label: "Nebulizer", desc: "Respiratory medication delivery" },
  { id: "cpap", label: "CPAP / BiPAP", desc: "Sleep apnea support devices" },
  { id: "feeding", label: "Feeding Pump", desc: "Enteral nutrition management" },
  { id: "ecg", label: "ECG Monitor", desc: "Cardiac rhythm monitoring" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function TopNavbar() {
  const navigate = useNavigate();
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">
        CareGhana
      </Link>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate("/nurse/dashboard")}
          className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition"
        >
          Save &amp; Exit
        </button>
        {/* Nurse avatar placeholder */}
        <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center overflow-hidden border-2 border-gray-200">
          <User className="w-5 h-5 text-teal-600" />
        </div>
      </div>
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
            <Link key={item} to="#" className="text-sm text-gray-500 hover:text-teal-600 transition">
              {item}
            </Link>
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
      {/* Nurse avatar + title */}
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
                isActive
                  ? "bg-teal-50 text-teal-700 border-l-4 border-teal-600"
                  : isDone
                  ? "text-gray-500 hover:bg-gray-50 cursor-pointer"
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
        <Link
          to="/help"
          className="flex items-center justify-center gap-2 border border-gray-200 text-sm text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition"
        >
          <HelpCircle className="w-4 h-4" /> Need Help?
        </Link>
      </div>
    </aside>
  );
}

// ─── Skill Tag ────────────────────────────────────────────────────────────────
function SkillTag({ label, selected, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-150 ${
        selected
          ? "bg-teal-400 border-teal-400 text-white"
          : "bg-white border-gray-200 text-gray-600 hover:border-teal-300"
      }`}
    >
      {selected ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <Plus className="w-3.5 h-3.5" />
      )}
      {label}
    </button>
  );
}

// ─── Equipment Checkbox ───────────────────────────────────────────────────────
function EquipmentItem({ item, checked, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`w-full flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-150 ${
        checked
          ? "border-teal-500 bg-teal-50"
          : "border-gray-200 bg-white hover:border-teal-200"
      }`}
    >
      <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border-2 transition ${
        checked ? "bg-teal-600 border-teal-600" : "border-gray-300 bg-white"
      }`}>
        {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
      <div>
        <p className={`text-sm font-semibold ${checked ? "text-teal-800" : "text-gray-800"}`}>
          {item.label}
        </p>
        <p className={`text-xs mt-0.5 ${checked ? "text-teal-600" : "text-gray-400"}`}>
          {item.desc}
        </p>
      </div>
    </button>
  );
}

// ─── Step 5: Skills Page ──────────────────────────────────────────────────────
export default function Step5Skills() {
  const [clinicalSkills, setClinicalSkills] = useState(["Medication Admin", "Wound Dressing", "Vitals Monitoring"]);
  const [interpersonalSkills, setInterpersonalSkills] = useState(["Communication", "Patience"]);
  const [equipment, setEquipment] = useState(["oxygen", "suction"]);
  const navigate = useNavigate();

  const toggleClinical = (skill) => {
    setClinicalSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleInterpersonal = (skill) => {
    setInterpersonalSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleEquipment = (id) => {
    setEquipment((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    // TODO: await api.post("/nurse/onboarding/skills", { clinicalSkills, interpersonalSkills, equipment });
    console.log("Step 5 - Skills:", { clinicalSkills, interpersonalSkills, equipment });
    navigate("/nurse/onboarding/location");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <TopNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10">
          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Professional Skills &amp; Equipment
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
              Detailing your capabilities helps us match you with families requiring specific
              levels of care. Select all areas where you hold professional competence.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-3 gap-6 items-start">

            {/* Left — Skills (2/3 width) */}
            <div className="col-span-2 space-y-5">

              {/* Clinical Services */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Clinical Services</h2>
                    <p className="text-xs text-gray-400">Select procedures you are certified to perform.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {CLINICAL_SERVICES.map((skill) => (
                    <SkillTag
                      key={skill}
                      label={skill}
                      selected={clinicalSkills.includes(skill)}
                      onToggle={() => toggleClinical(skill)}
                    />
                  ))}
                </div>
              </div>

              {/* Interpersonal Skills */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Interpersonal Skills</h2>
                    <p className="text-xs text-gray-400">Traits that define your bedside manner.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {INTERPERSONAL_SKILLS.map((skill) => (
                    <SkillTag
                      key={skill}
                      label={skill}
                      selected={interpersonalSkills.includes(skill)}
                      onToggle={() => toggleInterpersonal(skill)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Equipment Mastery (1/3 width) */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
                  <Home className="w-5 h-5 text-green-500" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">Equipment Mastery</h2>
              </div>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                Indicate home medical devices you are confident operating independently.
              </p>
              <div className="space-y-3">
                {EQUIPMENT_LIST.map((item) => (
                  <EquipmentItem
                    key={item.id}
                    item={item}
                    checked={equipment.includes(item.id)}
                    onToggle={() => toggleEquipment(item.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/experience")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back to Experience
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
