import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: {
    template: "%s | Luxe Estate",
    default: "Luxe | The Art of Living",
  },
  description: "Discover a sanctuary where architectural brilliance meets the tranquility of home. Exclusive luxury properties for the discerning few.",
  metadataBase: new URL("https://www.luxe-estate.com"),
  openGraph: {
    title: "Luxe | The Art of Living",
    description: "Exclusive luxury properties for the discerning few.",
    url: "https://www.luxe-estate.com",
    siteName: "Luxe Estate",
    images: [
      {
        url: "/og-image.jpg", // Needs an actual image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
