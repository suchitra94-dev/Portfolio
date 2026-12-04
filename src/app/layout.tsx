import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suchitra Pattanayak | Senior React Developer",
  description:
    "Senior React Developer and frontend engineer specializing in React, TypeScript, scalable architecture and performance optimization.",
  openGraph: {
    title: "Suchitra Pattanayak | Senior React Developer",
    description:
      "Frontend engineer specializing in React, TypeScript, scalable architecture and performance optimization.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
