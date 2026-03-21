import { Dialog } from "@headlessui/react";
import logo from "../../assets/images/logo_xl.png";
import logomd from "../../assets/images/logo_md.png";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { scroller } from "react-scroll";

const Header = () => {
  type NavigationItem = {
    id: string;
    name: string;
    href: string;
  };

  const navigation: NavigationItem[] = [
    { name: "Home", href: "/", id: "home" },
    // { name: "Install", id: "install", href: "/#install" },
    { name: "Blog", id: "blog", href: "/blog" },
    { name: "About", id: "about", href: "/about" },
    { name: "FAQ", href: "/faq", id: "faq" },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elemId = location.hash.substring(1);
      setTimeout(() => {
        scroller.scrollTo(elemId, {
          duration: 500,
          delay: 100,
          offset: -150,
          smooth: "easeInOutQuart",
        });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-sm ">
      <nav
        className="flex items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5 flex">
            <span className="sr-only">DataLine</span>
            <img
              className="h-6 w-auto mt-1.5"
              src={logo}
              alt="DataLine logo made"
            />
          </a>
        </div>

        {/* Mobile menu button */}

        <div className="flex lg:hidden">
          <div className="text-md mx-3 px-3 py-2 text-base font-semibold leading-7">
            <a
              href="https://github.com/RamiAwar/dataline"
              data-umami-event="go_to_github"
              className="flex group border rounded-xl transition-colors w-fit p-1 hover:bg-gray-700 duration-150"
            >
              <div className="flex items-center">
                {/* <div className="h-4 w-4 border-y-8 border-l-0 border-r-8 border-solid border-gray-700 group-hover:border-gray-600 border-y-transparent group-hover:border-y-transparent transition-colors"></div> */}
                <div className="flex h-10 items-center rounded-md font-medium text-white px-2">
                   Get Started Free
                </div>
              </div>
              <div className="flex h-10 w-10 items-center pr-2 justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6 text-gray-300 group-hover:text-white transition"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
            </a>
          </div>
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:gap-x-12 lg:justify-end items-center lg:mr-12">

          {navigation.map((item) => {
            return (
              <Link
                key={item.name}
                to={item.href}
                className="text-md font-medium leading-6 text-white"
              >
                {item.name}
              </Link>
            );
          })}
          
          <a
            data-umami-event="go_to_github"
            href="https://github.com/RamiAwar/dataline"
            className="flex group border rounded-xl transition-colors w-fit shrink-0 p-1 hover:bg-gray-700 duration-150"
          >
            <div className="flex items-center">
              {/* <div className="h-4 w-4 border-y-8 border-l-0 border-r-8 border-solid border-gray-700 group-hover:border-gray-600 border-y-transparent group-hover:border-y-transparent transition-colors"></div> */}
              <div className="flex h-10 items-center rounded-md font-medium text-white px-2">
                Get Started Free
              </div>
            </div>
            <div className="flex h-10 w-10 items-center pr-2 justify-center">
              <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6 text-gray-300 group-hover:text-white transition"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
            </div>
          </a>


        </div>
      </nav>

      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-50" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">DataLine</span>
              <img className="h-8 w-auto" src={logomd} alt="" />
            </a>
            <div className="text-md -mx-3 px-3 py-2 text-base font-semibold leading-7">
              <a
                data-umami-event="go_to_github"
                href="https://github.com/RamiAwar/dataline"
                className="flex group border rounded-xl transition-colors w-fit p-1 hover:bg-gray-700 duration-150"
              >
                <div className="flex items-center">
                  {/* <div className="h-4 w-4 border-y-8 border-l-0 border-r-8 border-solid border-gray-700 group-hover:border-gray-600 border-y-transparent group-hover:border-y-transparent transition-colors"></div> */}
                  <div className="flex h-10 items-center rounded-md font-medium text-white px-2">
                    {/* ⭐️  Get Started Free */}
                      Get Started Free
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center pr-2 justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6 text-gray-300 group-hover:text-white transition"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
                </div>
              </a>
            </div>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/25">
              <div className="space-y-2 py-6">
                {navigation.map((item) => {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-md -mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800"
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>
              {/* <div className="py-6">
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white hover:bg-gray-800"
                  >
                    Log in
                  </a>
                </div> */}
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
};

export default Header;
