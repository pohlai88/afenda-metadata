import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Afenda Metadata",
    template: "%s · Afenda Metadata",
  },
  applicationName: "Afenda Metadata",
  description:
    "AFENDA metadata catalog—entities, glossary, field kits, slices. Versioned, API-first, CI-ready.",
  appleWebApp: {
    capable: true,
    title: "Afenda Metadata",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [{ url: "/brand/afenda-mark.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [
      { url: "/brand/afenda-touch-icon.svg", sizes: "132x132", type: "image/svg+xml" },
    ],
    shortcut: "/brand/afenda-mark.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} h-full scroll-pt-[4.75rem]`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full min-w-0 flex-col overflow-x-clip">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
