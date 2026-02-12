import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elektryk [MIASTO] - instalacje, awarie, oswietlenie | [FIRMA]",
  description:
    "Elektryk w [MIASTO] i okolicach. Instalacje, naprawy awarii, rozdzielnie, oswietlenie. Szybkie terminy, darmowa wycena, gwarancja. Zadzwoń: [TELEFON].",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
