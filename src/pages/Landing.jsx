import { Link } from "react-router-dom";
import { ShieldCheck, Star, BadgeCheck, HeartHandshake } from "lucide-react";
import nurseImage from "../assets/nursing_landing.jpg";

// ─── Navbar ────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white shadow-sm sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tight">
        CareGhana
      </Link>

      {/* Center links */}
      <div className="hidden md:flex items-center gap-8">
        <Link
          to="/find-nurse"
          className="text-sm font-semibold text-gray-800 border-b-2 border-teal-500 pb-0.5 hover:text-teal-600 transition"
        >
          Find a Nurse
        </Link>
        <Link
          to="/register?role=nurse"
          className="text-sm text-gray-600 hover:text-teal-600 transition"
        >
          Join as a Nurse
        </Link>
        <Link
          to="/help"
          className="text-sm text-gray-600 hover:text-teal-600 transition"
        >
          Help
        </Link>
      </div>

      {/* Auth buttons */}
      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-sm text-gray-700 hover:text-teal-600 font-medium transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="bg-gray-900 text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-gray-700 transition"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

// ─── Hero Section ───────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="bg-slate-50 min-h-[85vh] flex items-center px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12">
        {/* Left text */}
        <div className="flex-1 max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
            Trusted Home Care &amp; Rewarding Careers for Ghana's Nurses
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-8">
            Connecting verified healthcare professionals with families who need
            dedicated care at home. Dignified care, rigorously vetted.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/find-nurse"
              className="bg-teal-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-teal-700 transition shadow-md"
            >
              Find a Nurse
            </Link>
            <Link
              to="/register?role=nurse"
              className="border-2 border-gray-800 text-gray-800 font-semibold px-6 py-3 rounded-md hover:bg-gray-800 hover:text-white transition"
            >
              Join as a Nurse
            </Link>
          </div>
        </div>

        {/* Right image card */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md w-full">
            <div className="bg-slate-100 px-4 pt-4 pb-2 flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-full px-3 py-1 text-xs text-gray-400 text-center">
                careghana.com
              </div>
            </div>
            <div className="p-5">
              <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-1">
                CareGhana
              </p>
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                Home Nursing
              </h3>
              <img
                src={nurseImage}
                alt="CareGhana Home Nursing"
                className="w-full object-cover rounded-lg"
                onError={(e) => {
                  // Fallback if image not found
                  e.target.style.display = "none";
                }}
              />
              <div className="mt-4">
                <button className="bg-teal-500 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-teal-600 transition">
                  Order Nurses
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Safety Features Section ────────────────────────────────────────────────
const safetyFeatures = [
  {
    icon: <BadgeCheck className="w-8 h-8 text-teal-600" />,
    title: "Verified Credentials",
    description:
      "Every nurse's license and qualifications are strictly verified with the Nursing and Midwifery Council of Ghana.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-teal-600" />,
    title: "Background Checks",
    description:
      "Comprehensive criminal and professional background checks are mandatory before placement.",
  },
  {
    icon: <Star className="w-8 h-8 text-teal-600" />,
    title: "Patient Ratings",
    description:
      "Transparent review system ensuring continuous quality of care and accountability.",
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-teal-600" />,
    title: "Reliable Care",
    description:
      "Consistent, professional support tailored to your family's unique healthcare needs.",
  },
];

function SafetySection() {
  return (
    <section className="bg-slate-100 py-20 px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Our Commitment to Safety
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            We prioritize your family's safety above all else with our rigorous
            verification process.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safetyFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="bg-teal-50 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-8 md:px-16 lg:px-24 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h4 className="text-lg font-bold text-gray-900 mb-2">CareGhana</h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            © 2024 CareGhana Nursing. Providing Dignified Care across Ghana.
          </p>
        </div>

        {/* Company */}
        <div>
          <h5 className="text-sm font-bold text-gray-800 mb-3">Company</h5>
          <ul className="space-y-2">
            <li>
              <Link
                to="/about"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/safety"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                Safety Guidelines
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h5 className="text-sm font-bold text-gray-800 mb-3">Services</h5>
          <ul className="space-y-2">
            <li>
              <Link
                to="/nurse-directory"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                Nurse Directory
              </Link>
            </li>
            <li>
              <Link
                to="/find-nurse"
                className="text-sm text-teal-600 font-medium hover:underline transition"
              >
                Find a Nurse
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h5 className="text-sm font-bold text-gray-800 mb-3">
            Legal &amp; Support
          </h5>
          <ul className="space-y-2">
            <li>
              <Link
                to="/privacy"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                to="/support"
                className="text-sm text-gray-500 hover:text-teal-600 transition"
              >
                Contact Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Landing Page ───────────────────────────────────────────────────────
export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SafetySection />
      </main>
      <Footer />
    </div>
  );
}

