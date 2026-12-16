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
  title: "Goodform | Wellness, without the all-or-nothing",
  description:
    "Build healthy habits at your own pace with beginner-friendly movement and food ideas that fit your life.",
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
