import localFont from "next/font/local";
import type { Metadata } from "next";
import Script from "next/script";
import { StoreProvider } from "@/store/StoreProvider";
import { TimeZoneCookie } from "@/features/shell/components/TimeZoneCookie";
import { siteContent } from "@/lib/content/site";
import { timeZoneCookieSetterScript } from "@/lib/dates/timeZone";
import "./globals.css";

const ibmPlexSans = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-sans-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteContent.title,
  description: siteContent.description,
  openGraph: {
    title: siteContent.title,
    description: siteContent.description,
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${ibmPlexSans.variable} h-full overflow-x-clip antialiased`}>
      <body className="flex min-h-full min-w-0 flex-col overflow-x-clip bg-background font-sans text-foreground">
        <Script id="finza-tz" strategy="beforeInteractive">
          {timeZoneCookieSetterScript()}
        </Script>
        <TimeZoneCookie />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
