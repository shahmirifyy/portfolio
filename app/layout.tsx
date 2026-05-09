import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shahmir Ali — Full Stack Developer",
  description: "Senior Full Stack Developer specializing in Node.js, NestJS, React.js, Next.js, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
