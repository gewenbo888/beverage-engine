import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Beverage Engine · The Civilization of Drinks — Tea, Coffee, Wine, Chemistry, Culture & the Future of What We Drink";
const TITLE_ZH = "饮料引擎 · 饮品的文明史 — 茶、咖啡、酒、化学、文化与未来饮品";
const DESC =
  "A civilization-scale, bilingual atlas of every drink humanity has ever made — water, tea, coffee, cocoa, fermented and distilled drinks, soft and energy and functional beverages, the chemistry of flavor, the biology of taste, the economics of trade, and the future of what we drink. Featuring an interactive Drink Genome, a Beverage Atlas, a 10,000-year timeline, flavor wheels, fermentation and distillation simulators.";

export const metadata: Metadata = {
  metadataBase: new URL("https://beverage-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "beverage", "drinks", "tea", "coffee", "wine", "beer", "cocoa", "chocolate drink",
    "fermentation", "distillation", "spirits", "whisky", "baijiu", "sake", "mead", "cider",
    "soft drinks", "carbonation", "energy drinks", "caffeine", "taurine", "functional beverage",
    "probiotics", "nootropics", "flavor chemistry", "aroma molecules", "taste biology", "umami",
    "drink genome", "beverage atlas", "tea civilization", "coffee civilization", "tea trade",
    "coffeehouse", "Mesoamerican cocoa", "beverage history", "flavor wheel", "tasting", "terroir",
    "future of food", "personalized nutrition", "lab-grown", "beverage economics", "trade routes",
    "饮料", "饮品", "茶", "咖啡", "葡萄酒", "啤酒", "可可", "发酵", "蒸馏", "烈酒", "白酒",
    "清酒", "蜂蜜酒", "苹果酒", "碳酸饮料", "能量饮料", "咖啡因", "牛磺酸", "功能饮料",
    "益生菌", "风味化学", "香气分子", "味觉生物学", "鲜味", "饮品基因组", "饮品地图集",
    "茶文明", "咖啡文明", "茶贸易", "咖啡馆", "饮品历史", "风味轮", "品鉴", "风土",
    "饮品未来", "个性化营养", "实验室培养", "饮品经济学", "贸易路线",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Beverage Engine · 饮料引擎 — The civilization of drinks: 17 bilingual chapters from water, tea, coffee, cocoa, ferments and spirits to soft, energy and functional drinks, the chemistry of flavor, the biology of taste, trade economics and the future — with an interactive Drink Genome, a Beverage Atlas and a four-lens AI guide" }],
    title: TITLE_EN,
    description:
      "Water · tea · coffee · cocoa · wine · beer · spirits · soft · energy · functional. A bilingual civilization-scale atlas of every drink humanity has made — with an interactive Drink Genome and Beverage Atlas.",
    url: "https://beverage-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Tea · coffee · wine · chemistry · taste · trade · future. The civilization of drinks, told bilingually — with a Drink Genome and a Beverage Atlas.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0705" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Spectral:wght@300;400;500;600&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://beverage-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-cream-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
