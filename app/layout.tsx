import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Victor Ogundele | AI Researcher & Engineer",
  description: "Portfolio of Victor Ogundele — AI Researcher specializing in Robotics, Computer Vision, and Edge AI. First Class Honors B.Eng graduate passionate about building intelligent autonomous systems for healthcare and agriculture.",
  keywords: ["Victor Ogundele", "AI Researcher", "Robotics", "Computer Vision", "Edge AI", "NSBE", "Nigeria", "Engineer"],
  authors: [{ name: "Victor Ogundele" }],
  openGraph: {
    type: "website",
    title: "Victor Ogundele | AI Researcher & Engineer",
    description: "AI Researcher specializing in Robotics, Computer Vision, and Edge AI deployment.",
    url: "https://victor-ogundele.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Victor Ogundele | AI Researcher & Engineer",
    description: "AI Researcher specializing in Robotics, Computer Vision, and Edge AI deployment.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
