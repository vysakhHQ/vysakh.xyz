import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VYSAKH — vysakh.xyz",
  description: "Personal creative-development portfolio & engineering laboratory.",
  metadataBase: new URL("https://vysakh.xyz"),
  openGraph: {
    title: "VYSAKH — vysakh.xyz",
    description: "Personal creative-development portfolio & engineering laboratory.",
    url: "https://vysakh.xyz",
    siteName: "VYSAKH",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Hydration-safe pre-paint styling to prevent 1-frame hero paint on forced intro */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var p = new URLSearchParams(window.location.search);
                var force = p.get('intro') === '1';
                var seen = sessionStorage.getItem('vysakh-intro-seen');
                if (force || !seen) {
                  var s = document.createElement('style');
                  s.id = 'intro-pending-style';
                  s.textContent = '.grid-bg, .vysakh-display-container, .intro-section-badge, .intro-status-badge, .intro-footer { opacity: 0 !important; } .border-draw-h { transform: scaleX(0) !important; } .intro-header-left, .intro-header-right { opacity: 0 !important; }';
                  document.head.appendChild(s);
                }
              } catch(e){}
            })();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--fg-primary)] font-sans">
        {children}
      </body>
    </html>
  );
}
