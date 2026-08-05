import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ShieldCheck, User, HelpCircle, RotateCcw } from "lucide-react";

// ─── Minimal Auth Navbar ─────────────────────────────────────────────────────
function AuthNavbar() {
  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold text-gray-900 tracking-tight">
        Dignified Care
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

// ─── Minimal Auth Footer ─────────────────────────────────────────────────────
function AuthFooter() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 px-8 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-gray-800">Dignified Care</p>
          <p className="text-xs text-gray-400 mt-0.5">
            © 2024 Dignified Care. All rights reserved.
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

// ─── Forgot Password Page ────────────────────────────────────────────────────
export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    // TODO: Replace with actual API call
    // await api.post("/auth/forgot-password", { identifier: data.identifier });
    console.log("Forgot password payload:", data);

    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <AuthNavbar />

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Card */}
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-md px-10 py-10">

          {!submitted ? (
            <>
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center">
                  <RotateCcw className="w-7 h-7 text-teal-600" />
                </div>
              </div>

              {/* Heading */}
              <h1 className="text-2xl font-bold text-gray-900 text-center mb-3">
                Forgot Password?
              </h1>
              <p className="text-sm text-gray-500 text-center leading-relaxed mb-8">
                No worries! Enter your registered email or phone number and
                we'll send you a link to reset your password.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email or Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email or Phone Number
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g. name@email.com"
                      {...register("identifier", {
                        required: "Email or phone number is required",
                      })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                        errors.identifier ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                  </div>
                  {errors.identifier && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.identifier.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <svg
                      className="animate-spin w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                  ) : (
                    "Send Reset Link"
                  )}
                </button>
              </form>

              {/* Return to Login */}
              <div className="flex justify-center mt-5">
                <Link
                  to="/login"
                  className="text-sm text-teal-600 font-semibold hover:underline flex items-center gap-1"
                >
                  ← Return to Login
                </Link>
              </div>

              {/* Security Note */}
              <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mt-6">
                <ShieldCheck className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-500 leading-relaxed">
                  <span className="font-semibold text-gray-700">
                    Security Note:
                  </span>{" "}
                  Your security is our priority. We use industry-standard
                  encryption to protect your data.
                </p>
              </div>
            </>
          ) : (
            /* ── Success State ── */
            <>
              <div className="flex justify-center mb-6">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-teal-600" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 text-center mb-3">
                Check your inbox!
              </h1>
              <p className="text-sm text-gray-500 text-center leading-relaxed mb-8">
                We've sent a reset link to{" "}
                <span className="font-semibold text-gray-700">
                  {getValues("identifier")}
                </span>
                . Check your email or SMS and follow the instructions.
              </p>
              <Link
                to="/login"
                className="block w-full text-center bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md"
              >
                ← Return to Login
              </Link>
            </>
          )}
        </div>

        {/* Contact Support */}
        <p className="text-sm text-gray-500 mt-6">
          Need immediate assistance?{" "}
          <Link
            to="/support"
            className="text-teal-600 font-semibold hover:underline"
          >
            Contact Support
          </Link>
        </p>
      </main>

      <AuthFooter />
    </div>
  );
}
