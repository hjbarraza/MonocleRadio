import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Klim Martina Plantijn — serif for display/headlines (DESIGN.md: serif display type).
const martinaPlantijn = localFont({
  src: [
    { path: "./fonts/MartinaPlantijn-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/MartinaPlantijn-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/MartinaPlantijn-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-serif",
  display: "swap",
});

// Klim Söhne — sans for chrome/metadata/controls (DESIGN.md: SF-equivalent role).
const soehne = localFont({
  src: [
    { path: "./fonts/Soehne-Buch.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Soehne-Buch-Kursiv.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Soehne-Halbfett.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Soehne-Dreiviertelfett.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Monocle Radio",
  description: "Live stream and on-demand episodes from Monocle 24.",
  manifest: "/manifest.json",
  icons: {
    apple: "/icons/icon-180.png",
    icon: "/icons/icon-192.png",
  },
  openGraph: {
    title: "Monocle Radio",
    description: "Live stream and on-demand episodes from Monocle 24.",
    url: "https://monocle.yuno.to",
    siteName: "Monocle Radio",
    images: [
      {
        url: "https://monocle.com/wp-content/uploads/2025/01/monocle_logo_radio_large_final-6426fda5b7c82.jpg",
        width: 822,
        height: 616,
        alt: "Monocle Radio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monocle Radio",
    description: "Live stream and on-demand episodes from Monocle 24.",
    images: [
      "https://monocle.com/wp-content/uploads/2025/01/monocle_logo_radio_large_final-6426fda5b7c82.jpg",
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Monocle Radio",
  },
  other: {
    // Legacy key still honored by older iOS Safari builds
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F1" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the head script sets data-theme before React loads.
    <html
      lang="en"
      className={`${martinaPlantijn.variable} ${soehne.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved theme before first paint, so there is no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
