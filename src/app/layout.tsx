import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { GlobalShell } from "@/components/GlobalShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const themeInitScript = `(function(){try{var t=localStorage.getItem("mms-theme");var theme=t==="light"||t==="dark"?t:"dark";document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Mutyala Mohan Surendra | Software & AI Developer",
  description:
    "Portfolio of Mutyala Mohan Surendra (Amrita Vishwa Vidyapeetham, Chennai). Building practical software—offline AI coding helpers, instant Linux face-unlock security, and lightweight tools that run without cloud servers.",
  keywords: [
    "Mutyala Mohan Surendra",
    "Mohan Surendra",
    "Software Developer",
    "AI Developer",
    "Full-Stack Developer",
    "VIDURA AI",
    "BLINK Linux Face Unlock",
    "VARUNA Ship Route Planner",
    "NanoCoder PyTorch",
    "Amrita Vishwa Vidyapeetham",
    "FLASH National Hackathon Winner",
  ],
  authors: [{ name: "Mutyala Mohan Surendra" }],
  creator: "Mutyala Mohan Surendra",
  openGraph: {
    title: "Mutyala Mohan Surendra | Software & AI Developer",
    description:
      "Building practical, reliable software—including offline AI coding helpers, instant face-unlock security for Linux laptops, and lightweight tools that run without expensive cloud servers.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased bg-base text-fg min-h-screen overflow-x-hidden">
        <GlobalShell>{children}</GlobalShell>
      </body>
    </html>
  );
}
