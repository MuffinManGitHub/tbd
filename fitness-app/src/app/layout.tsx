import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Goodform | Weekly workout plans and meal ideas",
  description:
    "Goodform generates personalized weekly workout schedules and meal suggestions, with session tracking, check-ins, and editable preferences.",
};

export const viewport: Viewport = {
  themeColor: "#f8f7f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} bg-background antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
