import { Marcellus, Mukta } from "next/font/google";
import { shop } from "./data";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--display" });
const body = Mukta({ subsets: ["latin"], weight: ["400", "700"], variable: "--body" });

const title = `${shop.name} | Designer Blouse & Aari Work Tailor in ${shop.city}`;
const description = `Ladies tailor in ${shop.city} for designer blouses, aari work, chudidhars, school uniforms, pinafores and alterations.`;

export const metadata = {
  metadataBase: new URL(shop.websiteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: shop.name, locale: "en_IN", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
