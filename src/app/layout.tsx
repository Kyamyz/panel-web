import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaPanel — Cloud Server",
  description: "Manage your game and application servers in one beautiful workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}