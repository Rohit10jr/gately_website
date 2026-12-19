import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { Link } from "@tanstack/react-router";
import { ImageWithFallback } from "./ImageWithFallback";
import { Logo } from "../Layouts/Logo";
import { ThemeToggle } from "../Layouts/ThemeToggle";
import { DecorativeBackground } from "../Layouts/DecorativeBackground";
import kiosk from "@/assets/images/kiosk.webp";
import {
  Shield,
  Users,
  QrCode,
  BarChart3,
  Eye,
  EyeOff,
  Hexagon,
  Triangle,
  Circle,
  Square,
} from "lucide-react";

// Full class names (Tailwind only generates classes written out in full).
// Label text is the darker shade in light mode so it passes WCAG AA.
const strengthStyles = {
  weak: {
    label: "Weak",
    bar: "bg-red-500",
    text: "text-red-700 dark:text-red-400",
  },
  good: {
    label: "Good",
    bar: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-400",
  },
  strong: {
    label: "Strong",
    bar: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-400",
  },
};

const features = [
  { icon: QrCode, label: "QR Check-in", desc: "Contactless entry" },
  { icon: Users, label: "Pre-registration", desc: "Invite ahead" },
  { icon: Shield, label: "Security Alerts", desc: "Real-time watchlist" },
  { icon: BarChart3, label: "Analytics", desc: "Visitor insights" },
];

const brands = [
  { icon: Hexagon, name: "Acme Corp" },
  { icon: Triangle, name: "Globex" },
  { icon: Circle, name: "Soylent" },
  { icon: Square, name: "Initech" },
];

const ease = [0.22, 1, 0.36, 1] as const;

// Parent staggers its children; each child fades and rises into place
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
// Features start once the intro and the card are on their way
const staggerLate: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const fieldCls =
  "w-full rounded-lg border border-overlay/10 bg-background px-4 py-2.5 text-sm text-foreground placeholder-gray-500 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-emerald-400";
const labelCls = "mb-1 block text-sm font-medium text-secondary-foreground";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-emerald-400";
const linkCls = `rounded font-medium text-accent transition-colors hover:text-accent-hover ${focusRing}`;
const ssoCls = `flex w-full items-center justify-center gap-2.5 rounded-lg border border-overlay/10 bg-background px-3 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-overlay/5 ${focusRing}`;

export default function GetStarted() {
  return (
    <MotionConfig reducedMotion="user">
      <GetStartedPage />
    </MotionConfig>
  );
}

// Animates its height to fit the content, so the card grows and shrinks smoothly
// when the signup and login forms swap. The padding keeps focus rings from being clipped.
function AutoHeight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="-m-1 overflow-hidden"
      initial={false}
      animate={{ height }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
    >
      <div ref={ref} className="p-1">
        {children}
      </div>
    </motion.div>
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

  const strength =
    strengthStyles[
      passwordStrength < 40 ? "weak" : passwordStrength < 80 ? "good" : "strong"
    ];

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setPassword("");
    setShowPassword(false);
  };

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
      <DecorativeBackground grid="fine" />
      {/* Static emerald glow behind the form (the animated site blob would ignore reduced motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 blur-3xl lg:right-[10%]"
      />

      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease }}
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8"
      >
        <Link
          to="/"
          aria-label="Gately home"
          className={`rounded-md ${focusRing}`}
        >
          <Logo />
        </Link>
        <ThemeToggle />
      </motion.header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-x-16 gap-y-12 px-6 pb-16 pt-6 lg:grid-cols-[1fr_28rem] lg:grid-rows-[auto_1fr] lg:px-8 lg:pt-12">
        {/* Intro (first on mobile, top left on desktop) */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-start-1 lg:row-start-1 lg:self-end"
        >
          <motion.h1
            variants={rise}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Welcome visitors.
            <br />
            <span className="text-accent">Not Risks.</span>
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-6 max-w-xl text-lg leading-8 text-secondary-foreground"
          >
            A smarter front desk that streamlines check-ins, enhances security,
            and creates effortless visitor experiences.
          </motion.p>
        </motion.div>

        {/* Login / signup card (after the intro on mobile, right column on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <div className="rounded-2xl border border-overlay/10 bg-surface/70 p-6 shadow-xl shadow-gray-900/5 backdrop-blur dark:shadow-black/20 sm:p-8">
            <AutoHeight>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isLogin ? "login" : "signup"}
                  initial={{ opacity: 0, x: isLogin ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isLogin ? -24 : 24 }}
                  transition={{ duration: 0.22, ease }}
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                      {isLogin ? "Welcome back" : "Create your account"}
                    </h2>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {isLogin
                        ? "Log in to manage your visitors."
                        : "Start your 14-day free Premium trial. No credit card required."}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      className={ssoCls}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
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
                      Continue with Google
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      className={ssoCls}
                    >
                      <svg
                        viewBox="0 0 21 21"
                        width="18"
                        height="18"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M0 0h10v10H0z" fill="#f25022" />
                        <path d="M11 0h10v10H11z" fill="#7fba00" />
                        <path d="M0 11h10v10H0z" fill="#00a4ef" />
                        <path d="M11 11h10v10H11z" fill="#ffb900" />
                      </svg>
                      Continue with Microsoft
                    </motion.button>
                  </div>

                  <div className="my-6 flex items-center">
                    <div className="flex-grow border-t border-overlay/10" />
                    <span className="mx-3 flex-shrink-0 text-xs font-medium text-muted-foreground">
                      {isLogin
                        ? "Or log in with email"
                        : "Or register with email"}
                    </span>
                    <div className="flex-grow border-t border-overlay/10" />
                  </div>

                  <form
                    className="space-y-4"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    {/* Name fields - Signup only */}
                    {!isLogin && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor={firstNameId} className={labelCls}>
                            First name
                          </label>
                          <input
                            id={firstNameId}
                            type="text"
                            autoComplete="given-name"
                            className={fieldCls}
                            placeholder="Jane"
                          />
                        </div>
                        <div>
                          <label htmlFor={lastNameId} className={labelCls}>
                            Last name
                          </label>
                          <input
                            id={lastNameId}
                            type="text"
                            autoComplete="family-name"
                            className={fieldCls}
                            placeholder="Doe"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor={emailId} className={labelCls}>
                        {isLogin ? "Email" : "Work email"}
                      </label>
                      <input
                        id={emailId}
                        type="email"
                        autoComplete="email"
                        className={fieldCls}
                        placeholder="jane@company.com"
                      />
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label
                          htmlFor={passwordId}
                          className="block text-sm font-medium text-secondary-foreground"
                        >
                          Password
                        </label>
                        {isLogin ? (
                          <a href="#" className={`text-xs ${linkCls}`}>
                            Forgot password?
                          </a>
                        ) : (
                          password.length > 0 && (
                            <span
                              aria-live="polite"
                              className={`text-xs font-semibold transition-colors ${strength.text}`}
                            >
                              <span className="sr-only">
                                Password strength:{" "}
                              </span>
                              {strength.label}
                            </span>
                          )
                        )}
                      </div>
                      <div className="relative">
                        <input
                          id={passwordId}
                          type={showPassword ? "text" : "password"}
                          autoComplete={
                            isLogin ? "current-password" : "new-password"
                          }
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={`${fieldCls} pr-11`}
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          className={`absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={showPassword ? "hide" : "show"}
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.6 }}
                              transition={{ duration: 0.12 }}
                            >
                              {showPassword ? (
                                <EyeOff size={16} aria-hidden="true" />
                              ) : (
                                <Eye size={16} aria-hidden="true" />
                              )}
                            </motion.span>
                          </AnimatePresence>
                        </button>
                      </div>
                      {/* Password strength meter - Signup only */}
                      {!isLogin && password.length > 0 && (
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-overlay/10">
                          <motion.div
                            className={`h-full rounded-full transition-colors duration-300 ${strength.bar}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${passwordStrength}%` }}
                            transition={{ duration: 0.3, ease }}
                          />
                        </div>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className={`mt-2 w-full rounded-lg bg-accent py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover dark:text-gray-900 ${focusRing}`}
                    >
                      {isLogin ? "Log in" : "Create account"}
                    </motion.button>
                  </form>

                  <p className="mt-6 text-center text-sm text-muted-foreground">
                    {isLogin
                      ? "Don't have an account?"
                      : "Already have an account?"}{" "}
                    <button
                      type="button"
                      onClick={handleToggle}
                      className={`font-semibold ${linkCls}`}
                    >
                      {isLogin ? "Sign up free" : "Log in"}
                    </button>
                  </p>
                  {!isLogin && (
                    <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                      By signing up, you agree to our{" "}
                      <Link to="/terms" className={linkCls}>
                        Terms
                      </Link>{" "}
                      and{" "}
                      <Link to="/privacy" className={linkCls}>
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </AutoHeight>
          </div>
        </motion.div>

        {/* Features + trust badges (after the card on mobile, bottom left on desktop) */}
        <motion.div
          variants={staggerLate}
          initial="hidden"
          animate="show"
          className="lg:col-start-1 lg:row-start-2"
        >
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <motion.li
                key={f.label}
                variants={rise}
                className="flex items-start gap-3 rounded-xl border border-overlay/5 bg-overlay/[0.03] p-4"
              >
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10">
                  <f.icon
                    className="h-[18px] w-[18px] text-accent"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {f.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div
            variants={rise}
            className="mt-12 border-t border-overlay/10 pt-8"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Trusted by innovative teams worldwide
            </p>
            <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-4">
              {brands.map((brand) => (
                <li
                  key={brand.name}
                  className="flex items-center gap-2 text-lg font-bold text-muted-foreground"
                >
                  <brand.icon className="h-5 w-5" aria-hidden="true" />
                  {brand.name}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </main>

      {/* Product visual: floating kiosk */}
      <section className="relative flex flex-col items-center px-6 pb-16 pt-8 lg:pb-24">
        <div className="relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[100px] lg:h-[460px] lg:w-[460px]"
          />

          {/* Rise into view once, then a slow float (transform: off with reduced motion) */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            >
              <ImageWithFallback
                src={kiosk}
                alt="Modern reception kiosk interface"
                className="h-auto w-[280px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.15)] sm:w-[360px] lg:w-[420px]"
              />
            </motion.div>
          </motion.div>
          <div
            aria-hidden="true"
            className="-mt-1 h-6 w-[300px] rounded-[50%] bg-gradient-to-b from-overlay/10 to-transparent blur-[2px] sm:w-[380px] lg:w-[440px]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="mt-8 max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your reception, <span className="text-accent">reimagined.</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-secondary-foreground">
            Provide a modern, intuitive check-in experience that reflects the
            innovation of your brand.
          </p>
        </motion.div>
      </section>

      <footer className="border-t border-overlay/10 px-6 py-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Gately. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-4">
            <Link
              to="/privacy"
              className={`rounded transition-colors hover:text-foreground ${focusRing}`}
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className={`rounded transition-colors hover:text-foreground ${focusRing}`}
            >
              Terms
            </Link>
            <Link
              to="/faq"
              className={`rounded transition-colors hover:text-foreground ${focusRing}`}
            >
              FAQ
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
