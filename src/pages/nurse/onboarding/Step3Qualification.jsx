import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, ShieldCheck, GraduationCap, Briefcase,
  Lightbulb, MapPin, Calendar, DollarSign, FileText,
  HelpCircle, CloudUpload, CheckCircle2, X, ChevronRight,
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

const CURRENT_STEP = 3;

const CERTIFICATIONS = [
  "Basic Life Support (BLS)",
  "Advanced Cardiac Life Support (ACLS)",
  "Pediatric Advanced Life Support (PALS)",
  "Wound Care Certified",
  "Geriatric Nursing",
  "Infection Prevention & Control",
  "Diabetes Management",
  "Mental Health First Aid",
];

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
function OnboardingSidebar({ currentStep }) {
  const navigate = useNavigate();
  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-8 px-4 sticky top-16 self-start min-h-screen">
      {/* Avatar + title */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 mb-3 border-2 border-gray-200 flex items-center justify-center">
          <User className="w-7 h-7 text-gray-300" />
        </div>
        <p className="text-sm font-bold text-gray-900 text-center">Nurse Onboarding</p>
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

// ─── Multi-file Upload Zone ───────────────────────────────────────────────────
function MultiUploadZone({ files, onFilesAdd, onFileRemove }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    onFilesAdd(dropped);
  };

  const handleChange = (e) => {
    const selected = Array.from(e.target.files);
    onFilesAdd(selected);
  };

  return (
    <div className="space-y-3">
      <div
        onClick={() => inputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        className={`border-2 border-dashed rounded-xl transition cursor-pointer py-10 flex flex-col items-center justify-center gap-2 ${
          isDragging
            ? "border-teal-500 bg-teal-50"
            : "border-gray-200 bg-gray-50 hover:border-teal-400 hover:bg-teal-50/30"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          className="hidden"
          onChange={handleChange}
        />
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
          <CloudUpload className="w-6 h-6 text-gray-500" />
        </div>
        <p className="text-sm font-semibold text-gray-600">Click to upload or drag and drop</p>
        <p className="text-xs text-gray-400">PDF, JPG, or PNG (Max. 5MB per file)</p>
      </div>

      {/* Uploaded files list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-teal-50 border border-teal-200 rounded-xl px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-teal-800">{file.name}</p>
                  <p className="text-xs text-teal-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onFileRemove(index)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
function SectionDivider({ title }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>
      <hr className="border-gray-200" />
    </div>
  );
}

// ─── Step 3: Qualifications Page ──────────────────────────────────────────────
export default function Step3Qualifications() {
  const [selectedCerts, setSelectedCerts] = useState([]);
  const [certFiles, setCertFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    qualification: "",
    yearOfCompletion: "",
    institution: "",
    licenseNumber: "",
    licenseExpiry: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const toggleCert = (cert) => {
    setSelectedCerts((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  const handleFilesAdd = (newFiles) => {
    setCertFiles((prev) => [...prev, ...newFiles]);
  };

  const handleFileRemove = (index) => {
    setCertFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.qualification) newErrors.qualification = "Please select a qualification";
    if (!formData.yearOfCompletion) newErrors.yearOfCompletion = "Year of completion is required";
    if (!formData.institution) newErrors.institution = "Training institution is required";
    if (!formData.licenseNumber) newErrors.licenseNumber = "License number is required";
    if (!formData.licenseExpiry) newErrors.licenseExpiry = "License expiry date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    // TODO: await api.post("/nurse/onboarding/qualifications", { ...formData, selectedCerts, certFiles });
    console.log("Step 3 - Qualifications:", { formData, selectedCerts, certFiles });
    navigate("/nurse/onboarding/experience");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      <div className="flex flex-1">
        <OnboardingSidebar currentStep={CURRENT_STEP} />

        <main className="flex-1 px-10 py-10 max-w-3xl">
          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Qualifications</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Please provide details of your core nursing education and active licenses to
              ensure professional verification.
            </p>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">

            {/* ── Primary Education ── */}
            <div>
              <SectionDivider title="Primary Education" />
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Nursing Qualification */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nursing Qualification
                    </label>
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                        errors.qualification ? "border-red-400" : "border-gray-200"
                      }`}
                    >
                      <option value="">Select your qualification</option>
                      <option value="certificate">Certificate in Nursing</option>
                      <option value="diploma">Diploma in Nursing</option>
                      <option value="bsc">BSc Nursing</option>
                      <option value="msc">MSc Nursing</option>
                      <option value="phd">PhD Nursing</option>
                    </select>
                    {errors.qualification && (
                      <p className="text-xs text-red-500 mt-1">{errors.qualification}</p>
                    )}
                  </div>

                  {/* Year of Completion */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Year of Completion
                    </label>
                    <input
                      type="number"
                      name="yearOfCompletion"
                      placeholder="YYYY"
                      min="1970"
                      max={new Date().getFullYear()}
                      value={formData.yearOfCompletion}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                        errors.yearOfCompletion ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.yearOfCompletion && (
                      <p className="text-xs text-red-500 mt-1">{errors.yearOfCompletion}</p>
                    )}
                  </div>
                </div>

                {/* Training Institution */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Training Institution
                  </label>
                  <input
                    type="text"
                    name="institution"
                    placeholder="e.g., Korle Bu Nursing Training College"
                    value={formData.institution}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.institution ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.institution && (
                    <p className="text-xs text-red-500 mt-1">{errors.institution}</p>
                  )}
                </div>
              </div>
            </div>

            {/* ── Professional License ── */}
            <div>
              <SectionDivider title="Professional License" />
              <div className="grid grid-cols-2 gap-4">
                {/* License Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    License Number (NMC)
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    placeholder="Enter license number"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.licenseNumber ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.licenseNumber && (
                    <p className="text-xs text-red-500 mt-1">{errors.licenseNumber}</p>
                  )}
                </div>

                {/* License Expiry Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    License Expiry Date
                  </label>
                  <input
                    type="date"
                    name="licenseExpiry"
                    value={formData.licenseExpiry}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                      errors.licenseExpiry ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.licenseExpiry && (
                    <p className="text-xs text-red-500 mt-1">{errors.licenseExpiry}</p>
                  )}
                </div>
              </div>
            </div>

            {/* ── Additional Certifications ── */}
            <div>
              <SectionDivider title="Additional Certifications" />
              <p className="text-sm text-gray-500 mb-4">
                Select any specialized certifications you currently hold.
              </p>
              <div className="flex flex-wrap gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => toggleCert(cert)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                      selectedCerts.includes(cert)
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-white text-gray-600 border-gray-300 hover:border-teal-400"
                    }`}
                  >
                    {cert}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Upload Certificates ── */}
            <div>
              <SectionDivider title="Upload Certificates" />
              <p className="text-sm text-gray-500 mb-4">
                Please upload scanned copies or clear photos of your nursing certificate
                and active NMC license.
              </p>
              <MultiUploadZone
                files={certFiles}
                onFilesAdd={handleFilesAdd}
                onFileRemove={handleFileRemove}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate("/nurse/onboarding/verification")}
              className="border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-gray-900 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition shadow-md"
            >
              Save &amp; Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>

      <AuthFooter />
    </div>
  );
}
