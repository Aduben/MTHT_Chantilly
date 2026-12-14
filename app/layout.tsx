import type { Metadata } from "next";
import { Montserrat, Open_Sans, Fraunces, Figtree, Noto_Serif_Ethiopic, Noto_Sans_Ethiopic } from "next/font/google";
import "../styles.css";

const nameFont = Montserrat({ subsets: ["latin"], weight: ["600"], variable: "--font-name", display: "swap" });
const heading = Open_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const geezSerif = Noto_Serif_Ethiopic({ subsets: ["ethiopic"], weight: ["500", "700"], variable: "--font-geez-serif", display: "swap" });
const geezSans = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], weight: ["400", "500", "600", "700"], variable: "--font-geez-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://menberetsebaotholytrinityeotc.org"),
  title: "Holy Trinity Ethiopian Orthodox Church | Chantilly, VA",
  description: "Holy Trinity Ethiopian Orthodox Church in Chantilly, Virginia. Visit us at 14595 Avion Pkwy for worship, community, and visitor information.",
  icons: { icon: "/holy-trinity-logo.png" },
  openGraph: {
    title: "Holy Trinity Ethiopian Orthodox Church | Chantilly, VA",
    description: "Worship, community, and visitor information in Chantilly, Virginia.",
    images: ["/holy-trinity-hero.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${nameFont.variable} ${heading.variable} ${serif.variable} ${sans.variable} ${geezSerif.variable} ${geezSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
