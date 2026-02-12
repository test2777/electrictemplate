import type { Metadata } from "next";
import "./globals.css";
import content from "./content/landing.json";

const baseTokens: Record<string, string> = {
  name: content.business.name,
  city: content.business.city,
  centerCity: content.business.centerCity,
  radiusKm: content.business.radiusKm,
  phone: content.business.phone,
  email: content.business.email,
  hours: content.business.hours,
  mapQuery: content.business.mapQuery,
};

const areaText = content.business.areaTemplate.replace(
  /\{(\w+)\}/g,
  (_, key: string) => baseTokens[key] ?? "",
);

const tokens: Record<string, string> = {
  ...baseTokens,
  area: areaText,
};

const applyTokens = (value: string) =>
  value.replace(/\{(\w+)\}/g, (_, key: string) => tokens[key] ?? "");

export const metadata: Metadata = {
  title: applyTokens(content.seo.titleTemplate),
  description: applyTokens(content.seo.descriptionTemplate),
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
