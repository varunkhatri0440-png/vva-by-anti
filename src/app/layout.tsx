import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/global/Footer";
import { GlobalChrome } from "@/components/global/GlobalChrome";
import { SkipLink } from "@/components/global/SkipLink";
import { getSiteUrl } from "@/lib/seo";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { getSiteSettings } from "@/lib/cms/repository";
import { DUR, STUDIO } from "@/motion/tokens";
import { BlueprintIntro } from "@/motion/transitions/BlueprintIntro";
import { TransitionOverlay } from "@/motion/transitions/TransitionOverlay";
import { TransitionProvider } from "@/motion/transitions/TransitionProvider";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "VVA Interiors & Architects",
    template: "%s | VVA Interiors & Architects",
  },
  description:
    "Creating Timeless Spaces Through Design, Architecture & Construction. Interior design, architecture, and turnkey construction across India.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "VVA Interiors & Architects",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const CONSENT_BOOTSTRAP_SCRIPT = `
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  var choice = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  };
  try {
    var saved = window.localStorage.getItem("vva-consent-v1");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && parsed.analytics_storage === "granted") {
        choice.analytics_storage = "granted";
        choice.ad_storage = parsed.ad_storage === "granted" ? "granted" : "denied";
        choice.ad_user_data = parsed.ad_user_data === "granted" ? "granted" : "denied";
        choice.ad_personalization = parsed.ad_personalization === "granted" ? "granted" : "denied";
      }
    }
  } catch (e) {}
  gtag("consent", "default", choice);
})();
`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173F30",
};

const MOTION_BOOTSTRAP_SCRIPT = `
(function () {
  var root = document.documentElement;
  try {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      root.classList.add("js-motion");
    }
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
    var saveData = Boolean(conn && conn.saveData);
    if (lowCores || saveData) {
      root.classList.add("motion-lite");
    }
    window.setTimeout(function () {
      if (root.dataset.motionReady !== "true") {
        root.classList.add("motion-failed");
      }
    }, ${DUR.failsafeMs});
  } catch (e) {
    root.classList.add("motion-failed");
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const validGtmId = gtmId && /^GTM-[A-Z0-9]+$/i.test(gtmId) ? gtmId : undefined;

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Sets Consent Mode v2 default before GTM loads.
          dangerouslySetInnerHTML={{ __html: CONSENT_BOOTSTRAP_SCRIPT }}
        />
        <script
          // Sets js-motion / motion-lite before first paint and arms the 4 s failsafe.
          dangerouslySetInnerHTML={{ __html: MOTION_BOOTSTRAP_SCRIPT }}
        />
        <noscript>
          <style>{`
            [data-split], [data-reveal] {
              opacity: 1 !important;
              transform: none !important;
              clip-path: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body
        style={
          {
            "--ease-studio": STUDIO.easeCss,
            "--duration-ui": DUR.ui + "s",
            "--duration-reveal": DUR.reveal + "s",
            "--nudge": STUDIO.nudge + "px",
          } as React.CSSProperties
        }
        className="text-forest bg-white font-sans antialiased"
      >
        {validGtmId ? (
          <Script id="vva-gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${validGtmId}');`}
          </Script>
        ) : null}
        <TransitionProvider>
          <SkipLink />
          <GlobalChrome
            phone={settings?.phone}
            whatsapp={settings?.whatsappUrl}
            requestConsent={Boolean(validGtmId)}
          />
          <SmoothScroll>{children}</SmoothScroll>
          <Footer />
          <BlueprintIntro />
          <TransitionOverlay />
        </TransitionProvider>
      </body>
    </html>
  );
}
