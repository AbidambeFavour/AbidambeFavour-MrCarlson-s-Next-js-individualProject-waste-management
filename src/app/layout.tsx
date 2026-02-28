import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenCity - Smart Waste Management System",
  description: "Connect with professional waste collectors. Easy scheduling, secure payments, and eco-friendly solutions for a cleaner city.",
  keywords: ["waste management", "garbage collection", "recycling", "eco-friendly", "GreenCity"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  );
}
