import type { Metadata } from "next";
import { AppProvider } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zelos Tech — Autonomous-Ready Delivery",
  description:
    "B2B same-day delivery platform for Singapore. Schedule dispatches, track deliveries in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
