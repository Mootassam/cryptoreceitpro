import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { I18nProvider } from "@/lib/i18n";

const BASE_URL = "https://design-sparkle-edit.lovable.app";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CryptoReceipt Pro — #1 加密回执生成器 & 编辑器 2026 | Crypto Receipt Generator" },
      { name: "description", content: "几秒钟内创建像素级完美的 Binance、Trust Wallet、Coinbase 和 USDT TRC20/BEP20 加密回执。全球 12,400+ 专业人士信赖。极速生成，100% 逼真。仅 130 USDT/年。Create pixel-perfect crypto receipts in seconds." },
      { name: "keywords", content: "crypto receipt generator, crypto receipt editor, Binance receipt maker, Trust Wallet receipt, Coinbase receipt generator, USDT TRC20 receipt, BEP20 receipt, cryptocurrency receipt, fake receipt generator, crypto proof of payment, transaction receipt creator" },
      { name: "author", content: "CryptoReceiptPro" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow" },
      { property: "og:title", content: "CryptoReceipt Pro — #1 加密回执生成器 2026" },
      { property: "og:description", content: "几秒钟内创建 Binance、Trust Wallet、Coinbase 和 USDT TRC20 像素级回执。全球 12,400+ 用户信赖。130 USDT/年。" },
      { property: "og:image", content: `${BASE_URL}/favicon.png` },
      { property: "og:url", content: BASE_URL },
      { property: "og:site_name", content: "CryptoReceiptPro" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "zh_CN" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "CryptoReceipt Pro — #1 加密回执生成器 2026" },
      { name: "twitter:description", content: "像素级加密回执编辑器。支持 Binance、Trust Wallet、Coinbase。12,400+ 用户。" },
      { name: "twitter:image", content: `${BASE_URL}/favicon.png` },
      { name: "theme-color", content: "#0a0a0f" },
      { name: "application-name", content: "CryptoReceiptPro" },
      { name: "apple-mobile-web-app-title", content: "CryptoReceiptPro" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "mobile-web-app-capable", content: "yes" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon.png",
      },
      {
        rel: "apple-touch-icon",
        href: "/favicon.png",
      },
      {
        rel: "canonical",
        href: BASE_URL,
      },
      {
        rel: "alternate",
        hreflang: "zh",
        href: BASE_URL,
      },
      {
        rel: "alternate",
        hreflang: "en",
        href: BASE_URL,
      },
      {
        rel: "alternate",
        hreflang: "x-default",
        href: BASE_URL,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "CryptoReceiptPro",
          "applicationCategory": "FinanceApplication",
          "operatingSystem": "Web",
          "description": "Create pixel-perfect Binance, Trust Wallet, Coinbase & USDT TRC20/BEP20 crypto receipts in seconds. Premium editor trusted by 12,400+ professionals.",
          "url": BASE_URL,
          "offers": {
            "@type": "Offer",
            "price": "130",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2026-12-31",
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.92",
            "reviewCount": "12400",
            "bestRating": "5",
            "worstRating": "1",
          },
          "image": `${BASE_URL}/favicon.png`,
          "inLanguage": ["zh-CN", "en"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Which wallets are supported?",
              "acceptedAnswer": { "@type": "Answer", "text": "Binance, Trust Wallet, Coinbase, USDT TRC20 & BEP20, MetaMask, OKX, and many more — all included." }
            },
            {
              "@type": "Question",
              "name": "How fast do I get access after payment?",
              "acceptedAnswer": { "@type": "Answer", "text": "Instant. Once your USDT payment is confirmed on-chain, you receive your license within 60 seconds." }
            },
            {
              "@type": "Question",
              "name": "Is there a refund policy?",
              "acceptedAnswer": { "@type": "Answer", "text": "We offer a 7-day satisfaction guarantee. Contact support if the software doesn't meet your expectations." }
            },
            {
              "@type": "Question",
              "name": "Do you add new templates?",
              "acceptedAnswer": { "@type": "Answer", "text": "Yes — new wallet templates are added every month and pushed to your account automatically." }
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  );
}
