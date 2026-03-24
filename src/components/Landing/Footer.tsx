import logomd from "../../assets/images/logo_md.png";

const navigation = {
  support: [
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
    { name: "Email: support@gately.app", href: "mailto:support@gately.app" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Pricing", href: "/pricing" },
  ],
  legal: [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-4 sm:pt-24 lg:px-8 lg:pt-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <img className="h-7 rounded-md" src={logomd} alt="Gately" />
            <p className="text-sm leading-6 text-gray-300">
              Simplifying every visitor experience.
            </p>
          </div>
          <div className="mt-16 xl:col-span-2 xl:mt-0">
            <div className="grid grid-cols-3 gap-8 ">
              <div className="text-left">

                <ul role="list" className=" space-y-4">
                  <h3 className="text-sm font-semibold leading-6 text-white ">
                  Support
                  </h3>
                  {navigation.support.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-sm leading-6 text-gray-300 hover:text-white"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-center">
                {/* <h3 className="text-sm font-semibold leading-6 text-white text-left w-auto  border border-yellow-500">
                  Company
                </h3> */}
                <ul role="list" className="space-y-4">
                  <h3 className="text-sm font-semibold leading-6 text-white text-left w-auto">
                  Company
                </h3>
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-sm leading-6 text-gray-300 hover:text-white "
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-end">
                {/* <h3 className="text-sm font-semibold leading-6 text-white text-left w-auto  border border-yellow-500">
                  Legal
                </h3> */}
                <ul role="list" className=" space-y-4">
                  <h3 className="text-sm font-semibold leading-6 text-white text-left w-auto ">
                  Legal
                </h3>
                  {navigation.legal.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-sm leading-6 text-gray-300 hover:text-white "
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-sm leading-5 text-gray-400">
            &copy; 2026 Gately I.N All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
