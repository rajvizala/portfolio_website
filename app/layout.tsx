import type { Metadata, Viewport } from "next";
import ScrollMotion from "@/components/ui/ScrollMotion";
import "./globals.css";
import "./background.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteUrl } from "@/lib/site";

const title = "Rajvi Zala — Solutions Architect at AWS";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s | Rajvi Zala" },
};
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body id="top">
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <ScrollMotion />
  </body></html>;
}
