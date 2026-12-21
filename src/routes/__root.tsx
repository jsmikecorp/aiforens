import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { NaverAdScript } from "@/components/ad-slot";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SITE } from "@/lib/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => {
    const meta: Array<{ charSet?: string; name?: string; property?: string; content?: string; title?: string }> = [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "application-name", content: SITE.name },
      { name: "apple-mobile-web-app-title", content: SITE.name },
      { property: "og:site_name", content: SITE.brand },
      { property: "og:locale", content: "ko_KR" },
      { property: "og:image", content: `${SITE.origin}/og.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE.origin}/og.jpg` },
      { name: "keywords", content: SITE.keywords },
      { name: "author", content: SITE.brand },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "theme-color", content: "#f4f7fb" },
    ];
    if (SITE.googleSiteVerification) meta.push({ name: "google-site-verification", content: SITE.googleSiteVerification });
    if (SITE.naverSiteVerification) meta.push({ name: "naver-site-verification", content: SITE.naverSiteVerification });
    const links: Array<{ rel: string; href: string; type?: string; crossOrigin?: "anonymous" }> = [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", href: "/rss.xml" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ];
    if (SITE.adsenseClient.trim()) {
      links.push({
        rel: "preconnect",
        href: "https://pagead2.googlesyndication.com",
        crossOrigin: "anonymous",
      });
    }
    return { meta, links };
  },
  component: () => (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <HeadContent />
        {SITE.adsenseClient.trim() ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(SITE.adsenseClient.trim())}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <NaverAdScript />
        <Scripts />
      </body>
    </html>
  ),
});
