import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Amr Tolba | Physiotherapy & Sports Rehabilitation",
  description: "Personal clinical workspace for physiotherapy and sports rehabilitation."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
