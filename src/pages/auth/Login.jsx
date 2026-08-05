import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";

export default function Login() {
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
    // const response = await api.post("/auth/login", data);
    // const { role } = response.data.user;
    console.log("Login payload:", data);

    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      // TODO: Navigate based on role returned from API
      // TODO: After API call, check onboarding status
// const { role, onboardingComplete } = response.data.user;

// if (role === "nurse" && !onboardingComplete) {
//   navigate("/nurse/onboarding");
// } else if (role === "nurse") {
//   navigate("/nurse/dashboard");
// } else {
//   navigate("/client/dashboard");
// }
      // if (role === "client") navigate("/client/dashboard");
      // if (role === "nurse") navigate("/nurse/dashboard");
      navigate("/client/dashboard"); // placeholder
    }, 1500);
  };

  const handleGoogleLogin = () => {
    // TODO: Integrate Google OAuth
    console.log("Google login clicked");
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-lg px-12 py-10">

        {/* Logo & Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-sm">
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
          <p className="text-sm text-gray-400 mt-1 tracking-wide">
            Dignified Care Access
          </p>
        </div>

        {/* Login / Sign Up Tab Toggle */}
        <div className="bg-gray-100 rounded-full p-1 flex mb-8 relative">
          {/* Sliding pill — stays on Login side */}
          <div
            className="absolute top-1 bottom-1 bg-white rounded-full shadow transition-transform duration-300 ease-in-out translate-x-0"
            style={{ width: "calc(50% - 4px)", left: "4px" }}
          />
          <button
            className="flex-1 text-sm font-bold py-2 rounded-full z-10 text-gray-900 transition-colors duration-300"
          >
            Login
          </button>
          <Link
            to="/register"
            className="flex-1 text-sm font-medium py-2 rounded-full z-10 text-gray-400 text-center transition-colors duration-300 hover:text-gray-600"
          >
            Sign Up
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Phone or Email */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Phone Number or Email
            </label>
            <input
              type="text"
              placeholder="Enter your details"
              {...register("identifier", {
                required: "Phone number or email is required",
              })}
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${
                errors.identifier ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.identifier && (
              <p className="text-xs text-red-500 mt-1">
                {errors.identifier.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-gray-800">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-bold text-gray-800 hover:text-teal-600 transition"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-900 hover:bg-gray-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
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
              "Login"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 font-medium">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 shadow-sm"
        >
          {/* Google icon SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="w-5 h-5"
          >
            <path
              fill="#FFC107"
              d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"
            />
            <path
              fill="#FF3D00"
              d="M6.3 14.7l6.6 4.8C14.7 16.1 19 13 24 13c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 7.5 29.5 5 24 5 16.2 5 9.4 9 6.3 14.7z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.4 35.5 26.8 36.5 24 36.5c-5.2 0-9.6-3.3-11.3-8H6.3C9.4 36.7 16.2 41 24 41z"
            />
            <path
              fill="#1976D2"
              d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.3 4.1-4.2 5.4l6.2 5.2C41 35.3 44 30 44 24c0-1.2-.1-2.4-.4-3.5z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <ShieldCheck className="w-4 h-4 text-gray-400" />
          <p className="text-xs text-gray-400">Your data is secure and protected</p>
        </div>

        {/* Sign up link */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-teal-600 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}