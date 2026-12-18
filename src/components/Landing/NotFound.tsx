import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Header from "../Layouts/Header";
import { BackgroundLayout } from "../Layouts/BackgroundLayout";
import Footer from "./Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="bg-gray-900 min-h-screen overflow-hidden flex flex-col justify-between border-r border-white/5">
        <div className="relative isolate flex flex-1 items-center justify-center px-6 pt-32 pb-24">
          <BackgroundLayout />
          <div className="text-center">
            <p className="text-7xl font-bold tracking-tight text-emerald-400 sm:text-9xl">
              404
            </p>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Page not found
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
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
                className="text-sm font-semibold text-gray-300 transition-colors hover:text-white"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
