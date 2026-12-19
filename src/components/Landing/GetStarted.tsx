import { useId, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ImageWithFallback } from "./ImageWithFallback";
import kiosk from "@/assets/images/kiosk.png";
import { Shield, Users, QrCode, BarChart3, Eye, EyeOff, Hexagon, Triangle, Circle, Square } from "lucide-react";

const strengthStyles = {
  weak: { label: "Weak", bar: "bg-red-400", text: "text-red-400" },
  good: { label: "Good", bar: "bg-amber-400", text: "text-amber-400" },
  strong: { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-500" },
};

export default function GetStarted() {
  return (
    <MotionConfig reducedMotion="user">
      <GetStartedPage />
    </MotionConfig>
  );
}

function GetStartedPage() {
  const id = useId();
  const firstNameId = `${id}-first-name`;
  const lastNameId = `${id}-last-name`;
  const emailId = `${id}-email`;
  const passwordId = `${id}-password`;
  const [isLogin, setIsLogin] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const passwordStrength = Math.min(100, (password.length / 8) * 100);

  const strength = strengthStyles[passwordStrength < 40 ? "weak" : passwordStrength < 80 ? "good" : "strong"];

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setPassword("");
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col text-neutral-900 overflow-x-hidden">
      
      {/* HERO SECTION (Split Layout) */}
      <section className="relative flex flex-col lg:flex-row min-h-screen">
        {/* Background Abstract Shapes */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 pointer-events-none" />
        <div className="absolute bottom-[10%] right-[30%] w-[30%] h-[30%] bg-violet-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-50 pointer-events-none" />

        {/* Left Column - About, Features, and Trust Badges */}
        <div className="flex-1 flex flex-col justify-center px-8 py-16 lg:px-16 xl:px-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-md">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-neutral-900">Gately</span>
            </Link>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
              Welcome visitors.{" "}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600">
                Not Risks.
              </span>
            </h1>
            <p className="text-neutral-500 text-lg max-w-xl leading-relaxed mb-12">
              A smarter front desk that streamlines check-ins, enhances security, and creates effortless visitor experiences.
            </p>

            <div className="space-y-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                 {/* Features */}
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    {[
                      { icon: QrCode, label: "QR Check-in", desc: "Contactless entry" },
                      { icon: Users, label: "Pre-registration", desc: "Invite ahead" },
                      { icon: Shield, label: "Security Alerts", desc: "Real-time watchlist" },
                      { icon: BarChart3, label: "Analytics", desc: "Visitor insights" },
                    ].map((f) => (
                      <div key={f.label} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 hover:bg-white hover:border-violet-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
                        <div className="rounded-lg bg-violet-100 p-1.5">
                          <f.icon className="h-4 w-4 text-violet-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-neutral-800">{f.label}</p>
                          <p className="text-xs text-neutral-500">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                
              </motion.div>
            </div>

            {/* Trust Badges (Social Proof) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="pt-10 border-t border-neutral-200/60"
            >
              <p className="text-sm font-semibold text-neutral-400 mb-6 uppercase tracking-widest">
                Trusted by innovative teams worldwide
              </p>
              <div className="flex flex-wrap gap-x-12 gap-y-6 items-center">
                {[
                  { icon: Hexagon, name: "Acme Corp", color: "text-violet-600" },
                  { icon: Triangle, name: "Globex", color: "text-blue-600" },
                  { icon: Circle, name: "Soylent", color: "text-emerald-600" },
                  { icon: Square, name: "Initech", color: "text-orange-600" },
                ].map((brand, i) => (
                  <motion.div
                    key={brand.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                    className="flex items-center gap-2 font-bold text-xl text-neutral-800 transition-opacity"
                  >
                    <brand.icon className={brand.color} /> {brand.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </motion.div>
        </div>

        {/* Right Column - Dynamic Login / Signup Form */}
        <div className="w-full lg:w-[500px] xl:w-[540px] bg-white flex flex-col justify-center px-8 py-12 lg:px-14 shadow-[rgba(0,0,0,0.08)_0px_16px_36px] relative z-20 lg:border-l border-neutral-100">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-sm mx-auto"
          >
            {/* Header */}
            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? "login-header" : "signup-header"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mb-6 text-center lg:text-left"
              >
                <h2 className="text-2xl font-bold mb-1.5 text-neutral-900">
                  {isLogin ? "Welcome back" : "Create your account"}
                </h2>
                <p className="text-neutral-500 text-sm">
                  {isLogin ? "Log in to manage your visitors." : "Start your 14-day free trial. No credit card required."}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* SSO Buttons - Stacked */}
            <div className="space-y-2.5 mb-5">
              <button className="w-full flex items-center justify-center gap-2.5 px-3 py-2.5 border border-neutral-200 rounded-xl hover:bg-neutral-50 hover:border-neutral-300 transition-all text-sm font-medium text-neutral-700 active:scale-[0.98]">
                <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
              <button className="w-full flex items-center justify-center gap-2.5 px-3 py-2.5 border border-neutral-200 rounded-xl hover:bg-neutral-50 hover:border-neutral-300 transition-all text-sm font-medium text-neutral-700 active:scale-[0.98]">
                <svg viewBox="0 0 21 21" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0h10v10H0z" fill="#f25022"/>
                  <path d="M11 0h10v10H11z" fill="#7fba00"/>
                  <path d="M0 11h10v10H0z" fill="#00a4ef"/>
                  <path d="M11 11h10v10H11z" fill="#ffb900"/>
                </svg>
                Continue with Microsoft
              </button>
            </div>

            <div className="relative flex items-center py-1.5 mb-5">
              <div className="flex-grow border-t border-neutral-200"></div>
              <span className="flex-shrink-0 mx-3 text-neutral-400 text-xs font-medium">
                {isLogin ? "Or log in with email" : "Or register with email"}
              </span>
              <div className="flex-grow border-t border-neutral-200"></div>
            </div>

            {/* Dynamic Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={isLogin ? "login-form" : "signup-form"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-3.5"
                onSubmit={(e) => e.preventDefault()}
              >
                {/* Name fields - Signup only */}
                {!isLogin && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor={firstNameId} className="text-xs font-semibold text-neutral-600">First Name</label>
                      <input id={firstNameId} type="text" autoComplete="given-name" className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors bg-neutral-50/50 focus:bg-white text-sm" placeholder="Jane" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor={lastNameId} className="text-xs font-semibold text-neutral-600">Last Name</label>
                      <input id={lastNameId} type="text" autoComplete="family-name" className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors bg-neutral-50/50 focus:bg-white text-sm" placeholder="Doe" />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor={emailId} className="text-xs font-semibold text-neutral-600">{isLogin ? "Email" : "Work Email"}</label>
                  <input id={emailId} type="email" autoComplete="email" className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors bg-neutral-50/50 focus:bg-white text-sm" placeholder="jane@company.com" />
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label htmlFor={passwordId} className="text-xs font-semibold text-neutral-600">Password</label>
                    {isLogin ? (
                      <a href="#" className="text-xs text-violet-600 font-medium hover:underline">Forgot password?</a>
                    ) : (
                      password.length > 0 && (
                        <span className={`text-xs font-semibold ${strength.text}`}>{strength.label}</span>
                      )
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id={passwordId}
                      type={showPassword ? "text" : "password"}
                      autoComplete={isLogin ? "current-password" : "new-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors bg-neutral-50/50 focus:bg-white text-sm"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {/* Password Strength Meter - Signup only */}
                  {!isLogin && password.length > 0 && (
                    <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${strength.bar}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${passwordStrength}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button type="submit" className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3 rounded-xl shadow-[0_4px_14px_0_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 text-sm mt-1">
                  {isLogin ? "Log In" : "Create Account"}
                </button>
              </motion.form>
            </AnimatePresence>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-500">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                <button onClick={handleToggle} className="text-violet-600 font-semibold hover:underline">
                  {isLogin ? "Sign up free" : "Log in"}
                </button>
              </p>
              {!isLogin && (
                <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
                  By signing up, you agree to our{" "}
                  <Link to="/terms" className="text-violet-600 font-medium hover:underline">Terms</Link> and{" "}
                  <Link to="/privacy" className="text-violet-600 font-medium hover:underline">Privacy Policy</Link>.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step 2: Product Visuals Section - Floating Kiosk */}
      <section className="py-6 lg:py-16 bg-[#fafafa] relative overflow-hidden flex items-center justify-center flex-col px-4">

        {/* Floating Kiosk Image */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Subtle bg tint behind kiosk */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] bg-violet-300/25 rounded-full filter blur-[100px] pointer-events-none" />

          {/* Rise-up entrance + continuous float */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            >
              <ImageWithFallback
                src={kiosk}
                alt="Modern reception kiosk interface"
                className="w-[300px] sm:w-[380px] lg:w-[440px] h-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              />
            </motion.div>
          </motion.div>

          {/* Reflective floor / ground gradient */}
          <div className="w-[320px] sm:w-[400px] lg:w-[460px] h-[24px] mt-[-4px] bg-gradient-to-b from-neutral-300/15 to-transparent rounded-[50%] filter blur-[2px]" />
        </div>
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mb-8 relative z-10"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 tracking-tight"><span className="text-neutral-900">Your reception, </span><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600">reimagined.</span></h2>
          <p className="text-lg text-neutral-500">Provide a modern, intuitive check-in experience that reflects the innovation of your brand.</p>
        </motion.div>
      </section>

      <footer className="border-t border-neutral-200 px-6 md:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Gately. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-neutral-900 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-neutral-900 transition-colors">Terms</Link>
            <Link to="/faq" className="hover:text-neutral-900 transition-colors">faq</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
