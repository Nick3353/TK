import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  User,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Lightbulb,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  HelpCircle,
  Camera,
  ChevronRight,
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

const CURRENT_STEP = 1;

// ─── Shared Navbar ────────────────────────────────────────────────────────────
function AuthNavbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">
        CareGhana
      </Link>
      <Link to="/help" className="text-gray-500 hover:text-teal-600 transition" title="Help">
        <HelpCircle className="w-6 h-6" />
      </Link>
    </nav>
  );
}

// ─── Shared Footer ────────────────────────────────────────────────────────────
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

// ─── Shared Sidebar ───────────────────────────────────────────────────────────
function OnboardingSidebar({ currentStep }) {
  const navigate = useNavigate();
  return (
    <aside className="w-60 min-h-full bg-white border-r border-gray-100 flex flex-col py-8 px-4 sticky top-16 self-start min-h-screen">
      <div className="mb-6 px-2">
        <p className="text-base font-bold text-gray-900">Nurse Onboarding</p>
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
                isActive
                  ? "bg-teal-50 text-teal-700 border-l-4 border-teal-600"
                  : isDone
                  ? "text-gray-500 hover:bg-gray-50 cursor-pointer"
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              <Icon
                className={`w-4 h-4 flex-shrink-0 ${
                  isActive ? "text-teal-600" : isDone ? "text-gray-400" : "text-gray-300"
                }`}
              />
              {step.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 mx-2">
        <Link
          to="/help"
          className="block text-center border border-gray-200 text-sm text-gray-600 py-2.5 rounded-xl hover:bg-gray-50 transition"
        >
          Need Help?
        </Link>
      </div>
    </aside>
  );
}

// ─── Step 1: Identity Page ────────────────────────────────────────────────────
export default function Step1Identity() {
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    // TODO: Save draft to API
    // await api.post("/nurse/onboarding/draft", { step: 1, ...getValues() });
    setTimeout(() => setIsSaving(false), 1000);
  };

  const onSubmit = (data) => {
    // TODO: Save step 1 data to API or context
    // await api.post("/nurse/onboarding/identity", data);
    console.log("Step 1 - Identity:", data);
    navigate("/nurse/onboarding/verification");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        {/* Main content */}
        <main className="flex-1 px-10 py-10 max-w-3xl">
          {/* Step heading */}
          <div className="mb-8">
            <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-1">
              Step {CURRENT_STEP} of {STEPS.length}
            </p>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Personal Identity</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Please provide your legal name and contact details. This information is critical
              for background checks and professional verification within the CareGhana network.
            </p>
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6 space-y-6">

              {/* Profile Photo */}
              <div className="flex items-start gap-6 pb-6 border-b border-gray-100">
                <div className="flex flex-col items-center gap-2">
                  <div
                    onClick={() => document.getElementById("photo-upload").click()}
                    className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex flex-col items-center justify-center bg-gray-50 cursor-pointer overflow-hidden hover:border-teal-400 transition"
                  >
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Camera className="w-7 h-7 text-gray-400" />
                        <span className="text-xs text-gray-400 mt-1">Upload</span>
                      </>
                    )}
                  </div>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm font-semibold text-gray-800 mb-1">Profile Photo</p>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3">
                    A clear, professional headshot facing the camera. This builds trust with
                    families seeking care.
                  </p>
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="photo-upload"
                      className="cursor-pointer border border-gray-300 text-sm px-4 py-1.5 rounded-md text-gray-700 hover:bg-gray-50 transition"
                    >
                      Choose File
                    </label>
                    <span className="text-xs text-gray-400">
                      {photoPreview ? "Photo selected ✓" : "No file chosen"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Full Legal Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Legal Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Jane Doe"
                  {...register("fullName", { required: "Full legal name is required" })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                    errors.fullName ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>
                )}
              </div>

              {/* Gender & Date of Birth */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    {...register("gender", { required: "Gender is required" })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.gender ? "border-red-400" : "border-gray-200"
                    }`}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not">Prefer not to say</option>
                  </select>
                  {errors.gender && (
                    <p className="text-xs text-red-500 mt-1">{errors.gender.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    {...register("dob", { required: "Date of birth is required" })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.dob ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.dob && (
                    <p className="text-xs text-red-500 mt-1">{errors.dob.message}</p>
                  )}
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+233 (0) 000 000 000"
                    {...register("phone", { required: "Phone number is required" })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.phone ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="jane.doe@example.com"
                    {...register("email", {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.email ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleSaveDraft}
                disabled={isSaving}
                className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save as Draft"}
              </button>
              <button
                type="submit"
                className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition shadow-md"
              >
                Continue to Verification
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </main>
      </div>

      <AuthFooter />
    </div>
  );
}
