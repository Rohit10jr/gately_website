import Header from "./Header";
import Footer from "@components/Landing/Footer";

// Header + full-height page column + Footer, shared by the _landing pages and the 404 page.
// The page's root element is a flex item here: give it flex-1 to fill a short page.
export const SiteLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    <div className="flex min-h-screen flex-col justify-between overflow-hidden bg-background">
      {children}
      <Footer />
    </div>
  </>
);
