import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  CheckCircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import logomd from "@/assets/images/logo_md.png";

const highlights = [
  "Setup in under 10 minutes — no hardware needed",
  "Digital check-ins with QR codes & kiosks",
  "Real-time visitor tracking & host notifications",
  "GDPR-ready with full audit trail",
  "Free 14-day trial, no credit card required",
];

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const fieldCls =
    "w-full rounded-lg bg-white border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition";

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left — Branding panel */}
      <div className="relative flex-1 flex flex-col justify-between bg-gray-950 px-8 py-12 sm:px-12 lg:px-16 xl:px-24 overflow-hidden">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-700/10 blur-3xl" />

        <div className="relative z-10">
          {/* Logo */}
          <Link to="/">
            <img src={logomd} alt="Gately" className="h-8 rounded-md" />
          </Link>

          {/* Hero text */}
          <div className="mt-16 sm:mt-24 lg:mt-32">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-tight">
              Your front desk,
              <br />
              <span className="text-emerald-400">reimagined.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-md leading-relaxed">
              Replace paper logbooks with a modern visitor management system
              that's fast, secure, and effortless.
            </p>

            {/* Feature checklist */}
            <ul className="mt-10 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom trust line */}
        <div className="relative z-10 mt-16">
          <p className="text-xs text-gray-600">
            Trusted by 500+ teams worldwide
          </p>
        </div>
      </div>

      {/* Right — Signup form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md">
          {submitted ? (
            <div className="text-center py-16">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                You're all set!
              </h2>
              <p className="text-gray-500 mb-8">
                Check your email to verify your account and get started.
              </p>
              <Link
                to="/"
                className="text-sm font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <>
              {/* Form header */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                  Create your account
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Start your free 14-day trial. No credit card needed.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane"
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Smith"
                      className={fieldCls}
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Acme Inc."
                    className={fieldCls}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Work email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className={fieldCls}
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      placeholder="Min. 8 characters"
                      className={`${fieldCls} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="w-4 h-4" />
                      ) : (
                        <EyeIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms checkbox */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    required
                    id="terms"
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label
                    htmlFor="terms"
                    className="text-xs text-gray-500 leading-relaxed"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="text-emerald-600 hover:text-emerald-500 underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-emerald-600 hover:text-emerald-500 underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 text-sm transition-colors duration-200 shadow-lg shadow-emerald-600/20"
                >
                  Get started free
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-gray-50 px-4 text-xs text-gray-400">
                    or continue with
                  </span>
                </div>
              </div>

              {/* Social auth placeholder */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Sign up with Google
              </button>

              {/* Login link */}
              <p className="mt-8 text-center text-sm text-gray-500">
                Already have an account?{" "}
                <a
                  href="#"
                  className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
