import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, ShieldCheck, Mail } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";

export default function Register() {
  const [activeTab, setActiveTab] = useState("signup"); // "login" | "signup"
  const [role, setRole] = useState("client"); // "client" | "nurse"
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    // TODO: Replace with actual API call
    // const payload = { ...data, role };
    // await api.post("/auth/register", payload);
    console.log("Register payload:", { ...data, role });

    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      // Navigate based on role after successful registration
      if (role === "nurse") {
        navigate("/nurse/onboarding");
      } else {
        navigate("/client/dashboard");
      }
    }, 1500);
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-sm">

        {/* Logo & Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-gray-800"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            CareGhana
          </h1>
        </div>

        {/* Login / Sign Up Tab Toggle */}
        <div className="bg-gray-200 rounded-full p-1 flex mb-8 relative">
          {/* Sliding pill */}
          <div
            className={`absolute top-1 bottom-1 w-1/2 bg-white rounded-full shadow transition-transform duration-300 ease-in-out ${
              activeTab === "signup" ? "translate-x-full" : "translate-x-0"
            }`}
            style={{ width: "calc(50% - 4px)", left: "4px" }}
          />
          <button
            onClick={() => {
              setActiveTab("login");
              navigate("/login");
            }}
            className={`flex-1 text-sm font-semibold py-2 rounded-full z-10 transition-colors duration-300 ${
              activeTab === "login" ? "text-gray-900" : "text-gray-500"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("signup")}
            className={`flex-1 text-sm font-semibold py-2 rounded-full z-10 transition-colors duration-300 ${
              activeTab === "signup" ? "text-gray-900" : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-800 mb-3">
            Select your role
          </p>
          <div className="grid grid-cols-2 gap-3">
            {/* Client Card */}
            <button
              type="button"
              onClick={() => setRole("client")}
              className={`flex flex-col items-center justify-center py-6 px-4 rounded-2xl border-2 transition-all duration-200 ${
                role === "client"
                  ? "border-gray-900 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 text-gray-800 mb-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14c-4 0-6 2-6 3v1h12v-1c0-1-2-3-6-3z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 17l1.5 2.5M6 17l-1.5 2.5"
                />
              </svg>
              <span className="text-sm font-bold text-gray-900">
                I am a Client
              </span>
            </button>

            {/* Nurse Card */}
            <button
              type="button"
              onClick={() => setRole("nurse")}
              className={`flex flex-col items-center justify-center py-6 px-4 rounded-2xl border-2 transition-all duration-200 ${
                role === "nurse"
                  ? "border-gray-900 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 text-gray-800 mb-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6M12 9v6M4 6h16M4 18h16M5 6V4h14v2M5 18v2h14v-2"
                />
              </svg>
              <span className="text-sm font-bold text-gray-900">
                I am a Nurse
              </span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your legal name"
              {...register("fullName", {
                required: "Full name is required",
                minLength: { value: 3, message: "Name is too short" },
              })}
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                errors.fullName ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-500 mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="e.g., 024 123 4567"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9\s]{10,13}$/,
                  message: "Enter a valid phone number",
                },
              })}
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                errors.phone ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email (optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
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
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className={`w-full px-4 py-3 pr-12 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                  errors.password ? "border-red-400" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? (
                  <Eye className="w-5 h-5" />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* OTP Notice */}
          <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
            <Mail className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-600 leading-relaxed">
              You will receive an OTP via SMS to securely verify your mobile
              number on the next step.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 shadow-md disabled:opacity-60 disabled:cursor-not-allowed mt-2"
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
              <>
                Create Account
                <span className="text-lg">→</span>
              </>
            )}
          </button>
        </form>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <ShieldCheck className="w-4 h-4 text-gray-400" />
          <p className="text-xs text-gray-400">Your data is secure and protected</p>
        </div>

        {/* Already have account */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-teal-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
