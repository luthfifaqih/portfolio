import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import { asset, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const title = `${profile.name} – ${profile.role}`;
const ogImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.role}`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.metaDescription,
  alternates: { canonical: `${siteUrl}/` },
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "16x16 32x32 48x48" },
      { url: asset("/favicon.svg"), sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: asset("/apple-icon.png"), sizes: "192x192" },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: `${siteUrl}/`,
    title,
    description: profile.metaDescription,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", images: [ogImage] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Tema dipasang sebelum React berjalan, jadi atribut <html> boleh berbeda.
    <html lang="id" className={schibsted.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans leading-relaxed antialiased">{children}</body>
    </html>
  );
}
