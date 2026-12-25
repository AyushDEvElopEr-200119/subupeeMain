import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import "./pages.css";
import "./conversion.css";
import "./showcase.css";
import "./additions.css";
import "./dashboards.css";
import "./scrollbars.css";
import "./preloader.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { OrganizationLd } from "@/components/JsonLd";
import Preloader from "@/components/Preloader";
import ScrollBar from "@/components/ScrollBar";
import SiteOverlays from "@/components/SiteOverlays";
import { config, site } from "@/data/siteData";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: "Subupee Infotech | White-label e-commerce suite and custom engineering", template: "%s | Subupee Infotech" },
  description: site.description,
  applicationName: site.legalName,
  // Titles and descriptions for social cards follow each page's own title and description.
  openGraph: { type: "website", siteName: site.legalName, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

// Marks the intro as seen before first paint, so it plays once per visit rather than on every load.
const INTRO_ONCE = `try{if(sessionStorage.intro)document.documentElement.classList.add("seen");sessionStorage.intro=1}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO_ONCE }} />
        <OrganizationLd />
        <a href="#top" className="skip">Skip to content</a>
        {/* Shown once per visit; the layout stays mounted between pages. */}
        <Preloader />
        <div className="progress" aria-hidden="true"><span /></div>
        <Header />
        {children}
        <Footer />
        <SiteOverlays />
        <ScrollBar />
      </body>
    </html>
  );
}
