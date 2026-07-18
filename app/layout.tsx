import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "The UX Library", template: "%s | The UX Library" },
  description: "A collectible, interactive library of UX disciplines, frameworks and practical methods.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
