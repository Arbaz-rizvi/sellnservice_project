// app/layout.tsx
import type { Metadata } from "next";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;
import { Geist, Geist_Mono } from "next/font/google";
// import { Header } from "./components/Header/Header";
import "./styles/globals.scss";
import AuthProvider from "@/context/AuthProvider";
import { Footer } from "./components/Footer/Footer";
// import { SpeedInsights } from "@vercel/speed-insights/next";
import { ScrollToTop } from "./components/ScrollToTop/ScrollToTop";
// import { CookieBanner } from "./components/CookiesBanner/CookiesBanner";
import Script from "next/script";
import { SiteSettingsProvider } from "@/context/SiteSettingsContext";
import { NewHeader } from "./components/NewHeader/NewHeader";
import { LoginModalProvider } from "@/context/LoginModalContext";
import { CityProvider } from "@/context/CityContext";
import { LayoutContent } from "./components/LayoutContent";
import { organizationSchema } from "./lib/seo/organizationSchema";
// import { HydrationOverlay } from "@builder.io/react-hydration-overlay";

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
  title: "SellNService | Instant Cash for Used Phones & Laptops",
  description: "Sell or repair your old devices with SellNService. Get instant cash, free home pickup, and secure transactions for your phones, laptops, and more. Sell now!",
  alternates: {
    canonical: `https://www.sellnservice.com/`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang="en">
      <head>{/* Optional: Add favicon or meta tags here */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

         {/* Google Tag Manager */}
        <Script id="gtm-head" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MTFGCVKM');
          `}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        {/* Google Ads (Conversion Tracking) → */}

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17544297890"
          strategy="afterInteractive"
        />

        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17544297890');
          `}
        </Script>

        {/* End Google Ads (Conversion Tracking) → */}

        {/* Google Analytics Script */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-FJNYD42E5R"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FJNYD42E5R', {
              page_path: window.location.pathname,
            });
          `}
        </Script>


        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MTFGCVKM"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <AuthProvider>
          <LoginModalProvider>
            <CityProvider>
              <SiteSettingsProvider>
                {/* <CookieBanner /> */}
                {/* <HydrationOverlay> */}
                {/* <Header /> */}
                <NewHeader />
                {/* <SpeedInsights /> */}
                <ScrollToTop />
                <LayoutContent>
                  {children}
                </LayoutContent>
                <Footer />
              </SiteSettingsProvider>
            </CityProvider>
          </LoginModalProvider>
          {/* </HydrationOverlay> */}
        </AuthProvider>
      </body>
    </html>
  );
}
