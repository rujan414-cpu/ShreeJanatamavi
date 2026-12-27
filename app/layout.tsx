import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shree Janata Ma Vi | Khudunabari",
  description: "School management and parent communication portal",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
