import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Rajvi Zala — AI Engineer & Full-Stack Developer",
  description:
    "AI Engineer and Full-Stack Developer. Masters in AI from University at Buffalo. Building scalable distributed systems, RAG pipelines, and production ML infrastructure.",
  openGraph: {
    title: "Rajvi Zala — AI Engineer & Full-Stack Developer",
    description:
      "Building scalable distributed systems and production-grade AI applications.",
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
        <CustomCursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
