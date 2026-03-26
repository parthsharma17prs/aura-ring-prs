import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Ring | The Digital Obsidian",
  description:
    "Designed for the digital elite. A seamless fusion of aerospace titanium and biometric intelligence.",
  keywords: ["smart ring", "wearable", "titanium", "biometric", "Aura Ring"],
  authors: [{ name: "Aura" }],
  openGraph: {
    title: "Aura Ring | The Digital Obsidian",
    description:
      "Designed for the digital elite. A seamless fusion of aerospace titanium and biometric intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable} ${manrope.variable} dark h-full antialiased`}
    >
      <head />
      <body className="min-h-full flex flex-col bg-background text-on-surface font-body selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
