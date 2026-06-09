import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Aliya Nadaf | Portfolio",
  description:
    "Personal portfolio of Aliya Nadaf - Third Year Diploma Computer Science Student, React Native Developer, and Tech Enthusiast.",
  keywords: [
    "Aliya Nadaf",
    "Portfolio",
    "Developer",
    "React Native",
    "Computer Science",
    "Student",
  ],
  authors: [{ name: "Aliya Nadaf" }],
  creator: "Aliya Nadaf",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Aliya Nadaf | Portfolio",
    description:
      "Personal portfolio of Aliya Nadaf - Third Year Diploma Computer Science Student, React Native Developer, and Tech Enthusiast.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1625",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
