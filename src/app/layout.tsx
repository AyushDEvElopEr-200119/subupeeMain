import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import "./pages.css";
import "./preloader.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Preloader from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Subupee Infotech | Full-stack development, UI/UX, APIs and payments",
    template: "%s | Subupee Infotech",
  },
  description: "Subupee Infotech is a tech agency for full-stack development, UI/UX design, API integrations and payment solutions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Shown once on the first visit; the layout stays mounted between pages. */}
        <Preloader />
        <div className="progress" aria-hidden="true"><span /></div>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
