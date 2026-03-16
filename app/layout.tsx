import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Rajvi Zala | AI Engineer and Full-Stack Software Engineer",
  description:
    "AI Engineer and Full-Stack Software Engineer building product-quality AI systems, scalable backend services, and visually polished web experiences.",
  openGraph: {
    title: "Rajvi Zala | AI Engineer and Full-Stack Software Engineer",
    description:
      "AI Engineer and Full-Stack Software Engineer building product-quality AI systems and scalable backend platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen font-sans antialiased">
        <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top,rgba(109,94,252,0.16),transparent_55%)]" />
        <Header />
        <main className="relative overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
