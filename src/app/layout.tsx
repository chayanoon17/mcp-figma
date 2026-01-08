import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOODFOOD Dashboard",
  description: "Restaurant Dashboard - Manage your food business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
