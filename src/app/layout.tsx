import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SkipLink } from "@/components/global/SkipLink";
import { SmoothScroll } from "@/motion/SmoothScroll";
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
  title: {
    default: "VVA Interiors & Architects",
    template: "%s | VVA Interiors & Architects",
  },
  description:
    "Creating Timeless Spaces Through Design, Architecture & Construction. Interior design, architecture, and turnkey construction across India.",
};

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
    }, 4000);
  } catch (e) {
    root.classList.add("motion-failed");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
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
      <body className="text-forest bg-white font-sans antialiased">
        <TransitionProvider>
          <SkipLink />
          <SmoothScroll>{children}</SmoothScroll>
          <BlueprintIntro />
          <TransitionOverlay />
        </TransitionProvider>
      </body>
    </html>
  );
}
