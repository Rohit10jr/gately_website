import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { DecorativeBackground } from "../Layouts/DecorativeBackground";
import { SiteLayout } from "../Layouts/SiteLayout";

// Rendered by __root (outside the _landing layout), so it wraps itself in SiteLayout
export default function NotFound() {
  return (
    <SiteLayout>
      <div className="relative isolate flex flex-1 items-center justify-center px-6 pb-24 pt-32">
        <DecorativeBackground grid="fine" blob="hero" />
        <div className="text-center">
          <p className="text-7xl font-bold tracking-tight text-accent sm:text-9xl">
            404
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-6 text-lg leading-8 text-secondary-foreground">
            Sorry, we couldn't find the page you're looking for.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to home
            </Link>
            <Link
              to="/contact"
              className="text-sm font-semibold text-secondary-foreground transition-colors hover:text-foreground"
            >
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
