import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Titan_One } from "next/font/google";
import "./globals.css";

const titanOne = Titan_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-titan-one",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vysakh Methalayil — vysakh.xyz",
    template: "%s · vysakh.xyz",
  },
  description:
    "Personal homepage and engineering portfolio of Vysakh Methalayil — backend systems, distributed telemetry, security-focused web software, and hardware experiments.",
  metadataBase: new URL("https://vysakh.xyz"),
  openGraph: {
    title: "Vysakh Methalayil — vysakh.xyz",
    description:
      "Backend systems, drone telemetry, webhook reliability, and playful independent web craft.",
    url: "https://vysakh.xyz",
    siteName: "vysakh.xyz",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vysakh Methalayil — vysakh.xyz",
    description:
      "Backend systems, drone telemetry, webhook reliability, and playful independent web craft.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6EED6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${titanOne.variable} ${bricolage.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-ink font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-sunflower text-ink border-2 border-ink px-4 py-2 font-mono text-xs font-bold shadow-[3px_3px_0_#24221F]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
