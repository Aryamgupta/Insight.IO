import type { Metadata } from "next";
import "./globals.css";
import { RosProvider } from "@/context/RosContext";

export const metadata: Metadata = {
  title: "Insight.IO Dashboard",
  description: "ERIC Robotics Telemetry Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <RosProvider>
          {children}
        </RosProvider>
      </body>
    </html>
  );
}
