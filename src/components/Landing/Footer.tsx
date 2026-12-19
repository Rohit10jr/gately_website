import { Link } from "@tanstack/react-router";
import { Logo } from "@components/Layouts/Logo";

type FooterLink = { name: string; href: string };

const columns: { title: string; className?: string; links: FooterLink[] }[] = [
  {
    title: "Support",
    links: [
      { name: "FAQ", href: "/faq" },
      { name: "Contact", href: "/contact" },
      { name: "Email: support@gately.app", href: "mailto:support@gately.app" },
    ],
  },
  {
    title: "Company",
    className: "flex justify-center",
    links: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Legal",
    className: "flex justify-end",
    links: [
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
    ],
  },
];

const linkClassName =
  "text-sm leading-6 text-secondary-foreground hover:text-foreground";

export default function Footer() {
  return (
    <footer className="relative" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-4 sm:px-8 sm:pt-24 lg:px-16 lg:pt-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Logo />
            <p className="text-sm leading-6 text-secondary-foreground">
              Simplifying every visitor experience.
            </p>
          </div>
          <div className="mt-16 xl:col-span-2 xl:mt-0">
            <div className="grid grid-cols-3 gap-8">
              {columns.map((column) => (
                <div key={column.title} className={column.className}>
                  <div>
                    <h3 className="text-sm font-semibold leading-6 text-foreground">
                      {column.title}
                    </h3>
                    <ul role="list" className="mt-6 space-y-4">
                      {column.links.map((item) => (
                        <li key={item.name}>
                          {item.href.startsWith("mailto:") ? (
                            <a href={item.href} className={linkClassName}>
                              {item.name}
                            </a>
                          ) : (
                            <Link to={item.href} className={linkClassName}>
                              {item.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-overlay/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-sm leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} Gately I.N All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
