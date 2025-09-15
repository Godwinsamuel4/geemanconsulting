
import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function SEOHead({
  title = "Geeman Consulting Limited - Professional Business Solutions",
  description = "Geeman Consulting delivers innovative solutions across IT, Travel & Tourism, Business Strategy, Education, and AI. Transform your business with our expert consulting services.",
  keywords = "business consulting, IT services, travel tourism, education training, artificial intelligence, digital transformation, professional services",
  image = "/api/placeholder/1200/630",
  url = "https://geeman-consulting.replit.app",
  type = "website"
}: SEOHeadProps) {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Geeman Consulting Limited" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Geeman Consulting Limited" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#1e40af" />
      <meta name="msapplication-TileColor" content="#1e40af" />
      
      {/* Structured Data for Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Geeman Consulting Limited",
          "url": url,
          "logo": `${url}/logo.png`,
          "description": description,
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "Global"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+1-555-0123",
            "contactType": "Customer Service",
            "email": "info@geeman.com"
          },
          "sameAs": [
            "https://linkedin.com/company/geeman-consulting",
            "https://twitter.com/geeman_consulting"
          ],
          "services": [
            "Information Technology Consulting",
            "Business Strategy Consulting",
            "Travel & Tourism Services",
            "Education & Training Programs",
            "Artificial Intelligence Solutions"
          ]
        })}
      </script>
    </Helmet>
  );
}
