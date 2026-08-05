import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, Upload, Camera, FileSearch, MapPinned,
  CheckCircle2, X,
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

const CURRENT_STEP = 2;

// ─── Navbar ───────────────────────────────────────────────────────────────────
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
function OnboardingSidebar({ currentStep, nursePhoto }) {
  const navigate = useNavigate();
  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col py-8 px-4 sticky top-16 self-start min-h-screen">
      {/* Nurse photo + title */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 mb-3 border-2 border-gray-200">
          {nursePhoto ? (
            <img src={nursePhoto} alt="Nurse" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="w-7 h-7 text-gray-300" />
            </div>
          )}
        </div>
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

// ─── Drag & Drop Upload Zone ──────────────────────────────────────────────────
function UploadZone({ id, accept, maxSize, hint, icon: Icon, onFileSelect, file, onClear }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFileSelect(dropped);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleClick = () => inputRef.current.click();

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (selected) onFileSelect(selected);
  };

  return (
    <div
      onClick={!file ? handleClick : undefined}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`relative border-2 border-dashed rounded-xl transition cursor-pointer ${
        file
          ? "border-teal-400 bg-teal-50 cursor-default"
          : isDragging
          ? "border-teal-500 bg-teal-50"
          : "border-gray-200 bg-gray-50 hover:border-teal-400 hover:bg-teal-50/30"
      } py-10 flex flex-col items-center justify-center gap-2`}
    >
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />

      {file ? (
        <>
          <CheckCircle2 className="w-10 h-10 text-teal-500" />
          <p className="text-sm font-semibold text-teal-700">{file.name}</p>
          <p className="text-xs text-teal-500">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onClear(); }}
            className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </>
      ) : (
        <>
          <Icon className="w-10 h-10 text-gray-400" />
          <p className="text-sm font-semibold text-gray-600">{hint.title}</p>
          <p className="text-xs text-gray-400">{hint.subtitle}</p>
        </>
      )}
    </div>
  );
}

// ─── Step 2: Verification Page ────────────────────────────────────────────────
export default function Step2Verification() {
  const [nationalIdFile, setNationalIdFile] = useState(null);
  const [passportPhotoFile, setPassportPhotoFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSaveDraft = () => {
    setIsSaving(true);
    // TODO: await api.post("/nurse/onboarding/draft", { step: 2 });
    setTimeout(() => setIsSaving(false), 1000);
  };

  const handleSubmit = () => {
    if (!nationalIdFile || !passportPhotoFile || !addressFile) {
      setError("Please upload all three required documents before continuing.");
      return;
    }
    setError("");
    // TODO: Upload files to API
    // const formData = new FormData();
    // formData.append("nationalId", nationalIdFile);
    // formData.append("passportPhoto", passportPhotoFile);
    // formData.append("addressProof", addressFile);
    // await api.post("/nurse/onboarding/verification", formData);
    console.log("Step 2 - Verification files:", { nationalIdFile, passportPhotoFile, addressFile });
    navigate("/nurse/onboarding/qualifications");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        {/* Main content */}
        <main className="flex-1 px-10 py-10 max-w-3xl">
          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Verification Documents
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              To ensure safety and build trust within the CareGhana network, please provide
              clear copies of the following documents.
            </p>
          </div>

          <div className="space-y-6">

            {/* ── National ID / Passport ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-gray-700" />
                  <h2 className="text-lg font-bold text-gray-900">National ID / Passport</h2>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 font-medium px-3 py-1 rounded-full">
                  Required
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Upload a valid, government-issued photo ID. Ensure all text and the photo are
                clearly legible.
              </p>
              <UploadZone
                id="national-id"
                accept=".svg,.png,.jpg,.jpeg,.pdf"
                icon={Upload}
                hint={{ title: "Click to upload or drag and drop", subtitle: "SVG, PNG, JPG or PDF (max. 5MB)" }}
                file={nationalIdFile}
                onFileSelect={setNationalIdFile}
                onClear={() => setNationalIdFile(null)}
              />
            </div>

            {/* ── Passport Photo ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-gray-700" />
                  <h2 className="text-lg font-bold text-gray-900">Passport Photo</h2>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 font-medium px-3 py-1 rounded-full">
                  Required
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                A recent, clear headshot with a plain light background. This will be used on
                your public profile.
              </p>
              <UploadZone
                id="passport-photo"
                accept=".jpg,.jpeg,.png"
                icon={Camera}
                hint={{ title: "Select photo to upload", subtitle: "JPG or PNG (max. 2MB, square ratio preferred)" }}
                file={passportPhotoFile}
                onFileSelect={setPassportPhotoFile}
                onClear={() => setPassportPhotoFile(null)}
              />
            </div>

            {/* ── Address Verification ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <MapPinned className="w-5 h-5 text-gray-700" />
                  <h2 className="text-lg font-bold text-gray-900">Address Verification</h2>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 font-medium px-3 py-1 rounded-full">
                  Required
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Provide a recent utility bill, bank statement, or tenancy agreement showing
                your current residential address (dated within the last 3 months).
              </p>
              <UploadZone
                id="address-doc"
                accept=".pdf,.jpg,.jpeg,.png"
                icon={FileSearch}
                hint={{ title: "Click to browse files", subtitle: "PDF, JPG or PNG (max. 5MB)" }}
                file={addressFile}
                onFileSelect={setAddressFile}
                onClear={() => setAddressFile(null)}
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="text-sm text-red-500 font-medium">{error}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/identity")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back to Identity
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition shadow-md"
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
