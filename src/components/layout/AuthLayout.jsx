import { Link } from "react-router-dom";
import { HelpCircle } from "lucide-react";

// ─── Auth Navbar ─────────────────────────────────────────────────────────────
function AuthNavbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">
        CareGhana
      </Link>
      <Link
        to="/help"
        className="text-gray-500 hover:text-teal-600 transition"
        title="Help"
      >
        <HelpCircle className="w-6 h-6" />
      </Link>
    </nav>
  );
}

// ─── Auth Footer ─────────────────────────────────────────────────────────────
function AuthFooter() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 px-8 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-gray-800">CareGhana</p>
          <p className="text-xs text-gray-400 mt-0.5">
            © 2024 CareGhana Nursing. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            to="/support"
            className="text-sm text-gray-500 hover:text-teal-600 transition"
          >
            Support
          </Link>
          <Link
            to="/privacy"
            className="text-sm text-gray-500 hover:text-teal-600 transition"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            className="text-sm text-gray-500 hover:text-teal-600 transition"
          >
            Terms of Service
          </Link>
          <Link
            to="/safety"
            className="text-sm text-gray-500 hover:text-teal-600 transition"
          >
            Safety Guidelines
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ─── Auth Layout Wrapper ──────────────────────────────────────────────────────
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {children}
      </main>
      <AuthFooter />
    </div>
  );
}
