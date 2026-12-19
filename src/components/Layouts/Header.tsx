import { Dialog, DialogPanel } from "@headlessui/react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { scroller } from "react-scroll";

type NavigationItem = {
  name: string;
  href: string;
};

const navigation: NavigationItem[] = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
];

const GetStartedButton = ({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => (
  <Link
    to="/signup"
    onClick={onClick}
    className={`group flex w-fit rounded-xl border border-gray-300 p-1 transition-colors duration-150 hover:bg-gray-100 dark:border-gray-200 dark:hover:bg-gray-700 ${className}`}
  >
    <div className="flex items-center">
      <div className="flex h-10 items-center whitespace-nowrap rounded-md px-2 font-medium text-foreground">
        Get Started Free
      </div>
    </div>
    <div className="flex h-10 w-10 items-center justify-center pr-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-6 w-6 text-secondary-foreground transition group-hover:text-foreground"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
        />
      </svg>
    </div>
  </Link>
);

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // TanStack's location.hash has no leading "#"
      const elemId = location.hash;
      setTimeout(() => {
        scroller.scrollTo(elemId, {
          duration: 500,
          delay: 100,
          offset: -150,
          smooth: "easeInOutQuart",
        });
      }, 100);
    }
  }, [location]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-sm">
      <nav
        className="flex items-center justify-between p-6 sm:px-8 lg:px-16"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 flex p-1.5">
            <Logo />
          </Link>
        </div>

        {/* Mobile menu button */}

        <div className="flex lg:hidden">
          <div className="text-md mx-3 px-3 py-2 text-base font-semibold leading-7">
            <GetStartedButton />
          </div>
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden items-center lg:mr-12 lg:flex lg:flex-1 lg:justify-end lg:gap-x-12">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-md font-medium leading-6 text-foreground"
            >
              {item.name}
            </Link>
          ))}

          <div className="flex items-center gap-x-4">
            <ThemeToggle />
            <GetStartedButton className="shrink-0" />
          </div>
        </div>
      </nav>

      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-overlay/10">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="-m-1.5 p-1.5"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Logo />
            </Link>
            <div className="text-md -mx-3 px-3 py-2 text-base font-semibold leading-7">
              <GetStartedButton onClick={() => setMobileMenuOpen(false)} />
            </div>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-muted-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/25">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-md -mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-gray-100 dark:hover:bg-surface"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6 text-base font-semibold leading-7">
                <div className="-mx-3 -my-2">
                  <ThemeToggle showLabel />
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Header;
