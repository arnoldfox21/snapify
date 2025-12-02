import { APP_NAME, APP_DESCRIPTION, APP_VERSION } from "@/lib/constants";

export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": APP_NAME,
    "description": APP_DESCRIPTION,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Any",
    "softwareVersion": APP_VERSION,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Organization",
      "name": "Snapify Team",
      "url": "https://snapify.cloud"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
