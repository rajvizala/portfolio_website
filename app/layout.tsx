import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajvi Zala | AI Engineer & Full-Stack Developer",
  description:
    "AI Engineer and Full-Stack Developer building scalable distributed systems and production-grade AI applications. Masters in AI from University at Buffalo. Specializing in RAG pipelines, LLM inference, and end-to-end ML systems.",
  openGraph: {
    title: "Rajvi Zala | AI Engineer & Full-Stack Developer",
    description:
      "Building scalable distributed systems and production-grade AI applications. Specializing in RAG pipelines, LLM inference, and distributed ML.",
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
