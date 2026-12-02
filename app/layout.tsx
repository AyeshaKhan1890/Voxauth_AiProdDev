import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Applies the saved color mode before first paint so the page never flashes the wrong theme.
const themeInitScript = `(function(){try{var t=localStorage.getItem("voxauth-theme");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "VoxAuth — Hear what’s real",
    template: "%s · VoxAuth",
  },
  description:
    "Multilingual voice authenticity and audio forensics—starting with Urdu.",
  applicationName: "VoxAuth",
  keywords: [
    "voice authenticity",
    "deepfake detection",
    "Urdu AI",
    "audio forensics",
  ],
  openGraph: {
    title: "VoxAuth — Hear what’s real",
    description:
      "Detect synthetic speech, understand the evidence, and act with confidence.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1792,
        height: 910,
        alt: "VoxAuth — Hear what’s real",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VoxAuth — Hear what’s real",
    description: "Multilingual voice authenticity, built for evidence.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
