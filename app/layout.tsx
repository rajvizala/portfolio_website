import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./background.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const title = "Rajvi Zala — AI Engineer & Full-Stack Developer";
const description = "New York–based engineer building AI applications, search systems, and software for human motion. Explore projects, experience, and research.";
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-website-ten-woad-80.vercel.app"),
  title: { default: title, template: "%s | Rajvi Zala" },
  description,
  openGraph: { title, description, type: "website", siteName: "Rajvi Zala", images: ["/social.jpg"] },
  twitter: { card: "summary_large_image", images: ["/social.jpg"] },
};
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body id="top">
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
  </body></html>;
}
