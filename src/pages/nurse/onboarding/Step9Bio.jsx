import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, LogOut, ShieldCheck as ShieldIcon,
  Briefcase as BriefcaseIcon, MapPin as MapPinIcon,
  DollarSign as DollarIcon, Info, CheckCircle2,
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

const CURRENT_STEP = 9;
const MAX_WORDS = 500;

// ─── Navbar ───────────────────────────────────────────────────────────────────
function AuthNavbar() {
  const navigate = useNavigate();
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <ShieldIcon className="w-5 h-5 text-gray-700" />
        <span className="text-lg font-bold text-gray-900 tracking-tight">Dignified Care</span>
      </div>
      <div className="flex items-center gap-4">
        <Link to="/help" className="text-gray-400 hover:text-teal-600 transition" title="Help">
          <HelpCircle className="w-5 h-5" />
        </Link>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-gray-400 hover:text-gray-700 transition"
          title="Exit"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function AuthFooter() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 px-8 py-5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-400">© 2024 Dignified Care. Professional Nursing Placement.</p>
        <div className="flex items-center gap-6">
          {["Privacy Policy", "Terms of Service", "Security Standards"].map((item) => (
            <Link key={item} to="#" className="text-xs text-gray-400 hover:text-teal-600 transition">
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
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-6 px-4 sticky top-16 self-start min-h-screen">
      {/* Title + progress */}
      <div className="mb-5 px-1">
        <p className="text-sm font-bold text-gray-900">Nurse Onboarding</p>
        <p className="text-xs text-gray-400 mt-0.5">Profile Completion: 100%</p>
        {/* Progress bar */}
        <div className="mt-2 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-teal-600 rounded-full w-full transition-all duration-500" />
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
    </aside>
  );
}

// ─── Profile Preview Card ─────────────────────────────────────────────────────
function ProfilePreview() {
  return (
    <div className="space-y-4">
      {/* Main profile card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
          Profile Preview
        </p>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-teal-100 overflow-hidden border-2 border-gray-200">
              <User className="w-full h-full p-4 text-teal-400" />
            </div>
            {/* Verified badge */}
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center border-2 border-white">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" strokeWidth={3} />
            </div>
          </div>
          <p className="text-base font-bold text-gray-900 mt-3">Sarah Osei</p>
          <span className="mt-1 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
            Registered General Nurse
          </span>
        </div>

        <hr className="border-gray-100 mb-4" />

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <BriefcaseIcon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Experience</p>
              <p className="text-sm font-semibold text-gray-800">8 Years</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPinIcon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Location</p>
              <p className="text-sm font-semibold text-gray-800">Accra, East Legon</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <DollarIcon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-400">Rate</p>
              <p className="text-sm font-semibold text-gray-800">GHS 150 / hr</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info note */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-gray-500 leading-relaxed">
          Upon submission, our clinical team will review your credentials within 24-48 hours.
          Ensure all details are accurate to avoid delays in verification.
        </p>
      </div>
    </div>
  );
}

// ─── Step 9: Bio Page ─────────────────────────────────────────────────────────
export default function Step9Bio() {
  const [bio, setBio] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const wordCount = bio.trim() === "" ? 0 : bio.trim().split(/\s+/).length;

  const handleBioChange = (e) => {
    const text = e.target.value;
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    if (words <= MAX_WORDS) {
      setBio(text);
      setError("");
    }
  };

  const handleSubmit = async () => {
    if (wordCount < 10) {
      setError("Please write at least 10 words for your bio.");
      return;
    }
    setIsSubmitting(true);
    // TODO: await api.post("/nurse/onboarding/bio", { bio });
    // TODO: await api.post("/nurse/onboarding/submit");
    console.log("Step 9 - Bio submitted:", bio);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/nurse/dashboard");
    }, 1500);
  };

  const handleSaveLater = () => {
    // TODO: await api.post("/nurse/onboarding/draft", { step: 9, bio });
    console.log("Saved bio draft:", bio);
    navigate("/nurse/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10">
          {/* Heading */}
          <div className="mb-8">
            <p className="text-sm text-gray-500 font-medium mb-1">Professional Bio &amp; Final Review</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
              Introduce yourself to families and review your profile details before submitting
              for verification.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-3 gap-6 items-start">

            {/* Left — Bio (2/3) */}
            <div className="col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                {/* Section title */}
                <div className="flex items-center gap-2 mb-5">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <h2 className="text-base font-bold text-gray-900">Professional Introduction</h2>
                </div>

                {/* Bio label */}
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Bio
                </label>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Write a compelling summary of your nursing experience, specialized skills,
                  and why you are passionate about providing dignified care. This is the first
                  thing families will read.
                </p>

                {/* Textarea */}
                <textarea
                  rows={8}
                  placeholder="I am a dedicated Registered General Nurse with over 5 years of experience specializing in geriatric care..."
                  value={bio}
                  onChange={handleBioChange}
                  className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none ${
                    error ? "border-red-400" : "border-gray-200"
                  }`}
                />

                {/* Word count */}
                <div className="flex items-center justify-between mt-2">
                  {error ? (
                    <p className="text-xs text-red-500">{error}</p>
                  ) : (
                    <span />
                  )}
                  <p className={`text-xs ml-auto ${wordCount >= MAX_WORDS ? "text-red-500" : "text-gray-400"}`}>
                    {wordCount} / {MAX_WORDS} words
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-6">
                <button
                  type="button"
                  onClick={handleSaveLater}
                  className="text-sm text-gray-500 hover:text-gray-700 font-medium transition"
                >
                  Save and Finish Later
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate("/nurse/onboarding/pricing")}
                    className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-full hover:bg-gray-50 transition"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-7 py-3 rounded-full flex items-center gap-2 transition shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <ShieldIcon className="w-4 h-4" />
                        Submit for Verification
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right — Profile Preview (1/3) */}
            <ProfilePreview />
          </div>
        </main>
      </div>

      <AuthFooter />
    </div>
  );
}
