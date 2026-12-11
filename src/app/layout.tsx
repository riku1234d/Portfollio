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
  title: "Chandi Prasad Mishra — Software Developer & Full-Stack Engineer",
  description:
    "Computer Science Engineering student at GIET University. Software developer focused on full-stack web development, AI/ML, and ServiceNow. ServiceNow CSA & CAD certified.",
  keywords: [
    "Chandi Prasad Mishra",
    "Software Developer",
    "Full-Stack Developer",
    "React.js",
    "ServiceNow CSA",
    "ServiceNow CAD",
    "GIET University",
    "Odisha",
  ],
  authors: [{ name: "Chandi Prasad Mishra" }],
  openGraph: {
    title: "Chandi Prasad Mishra — Software Developer",
    description:
      "Computer Science Engineering student at GIET University. Full-stack web development, AI/ML, ServiceNow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-fg)]">
        {children}
      </body>
    </html>
  );
}
