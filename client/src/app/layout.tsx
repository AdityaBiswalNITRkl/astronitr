import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import "./landing.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import SpaceBackground from "@/components/SpaceBackground";
import Footer from "@/components/Footer";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASTRONITR – Astronomy & Space Club | NIT Rourkela",
  description:
    "ASTRONITR is the official Astronomy & Space Club of NIT Rourkela. Explore events, stargazing sessions, workshops, and more.",
  keywords: ["ASTRONITR", "NIT Rourkela", "Astronomy Club", "Space Club", "Stargazing"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrument.variable} ${inter.variable} h-full`}>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ background: "#050711", color: "#f8fafc", fontFamily: "var(--font-inter), sans-serif" }}
      >
        <AuthProvider>
          <SpaceBackground astronaut={false} />
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
