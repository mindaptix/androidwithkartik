import Script from "next/script";
import { siteConfig } from "@/lib/site";

/**
 * Google Analytics 4 (gtag.js). Only loads in production builds, so local
 * development doesn't send visits. Client-side route changes are counted by
 * GA4's enhanced measurement ("page changes based on browser history").
 */
export function GoogleAnalytics() {
  const id = siteConfig.gaId;
  if (process.env.NODE_ENV !== "production" || !id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
