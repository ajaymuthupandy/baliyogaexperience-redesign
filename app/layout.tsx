import type { Metadata } from "next";
import { Courgette, Jost } from "next/font/google";
import "./globals.css";

const script = Courgette({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });
const sans = Jost({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Yoga Teacher Training in Bali | Bali Yoga Experience",
  description:
    "Yoga Alliance USA certified 100, 200 and 300 hour yoga teacher training and 6 day yoga retreats in Klungkung, Bali. Starts the 1st of every month.",
  icons: { icon: "/media/cropped-Bali-Yoga-Experience-Logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
