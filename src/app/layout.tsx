import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Noto_Sans_Devanagari, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { SignatureCursor } from "@/components/ui/SignatureCursor";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "निर्माण '27 — Build Beyond Boundaries | NIRMAAN",
  description:
    "NIRMAAN '27 is a premium national hackathon where builders turn bold ideas into working products.",
  openGraph: { title: "NIRMAAN '27", description: "Build the future. Join the hackathon.", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#090711",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${devanagari.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-midnight"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SignatureCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
