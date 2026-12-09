import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sazidul Islam | Data Analytics & Information Management Consultant",
  description: "I help organisations turn complex data into meaningful insights, trusted reporting and better decisions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}