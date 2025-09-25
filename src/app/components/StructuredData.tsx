export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Hardik Patel",
    "jobTitle": "Licensed Canadian Realtor",
    "description": "Professional real estate agent with over 10 years of experience helping families buy and sell homes across major Canadian cities including Toronto, Vancouver, Calgary, and Montreal.",
    "url": "https://hardikpatelrealtor.ca",
        "image": "https://hardikpatelrealtor.ca/realtor/hardik-patel.png",
    "telephone": "+1-555-123-4567",
    "email": "hardik.patel@canadianrealtor.ca",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main Street",
      "addressLocality": "Toronto",
      "addressRegion": "ON",
      "postalCode": "M5H 2N2",
      "addressCountry": "CA"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Toronto",
        "containedInPlace": {
          "@type": "Province",
          "name": "Ontario"
        }
      },
      {
        "@type": "City", 
        "name": "Vancouver",
        "containedInPlace": {
          "@type": "Province",
          "name": "British Columbia"
        }
      },
      {
        "@type": "City",
        "name": "Calgary", 
        "containedInPlace": {
          "@type": "Province",
          "name": "Alberta"
        }
      },
      {
        "@type": "City",
        "name": "Montreal",
        "containedInPlace": {
          "@type": "Province", 
          "name": "Quebec"
        }
      }
    ],
    "serviceType": [
      "Real Estate Sales",
      "Home Buying Consultation",
      "Property Valuation",
      "Market Analysis",
      "Investment Property Advice"
    ],
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Real Estate License",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Canadian Real Estate Association"
      }
    },
    "knowsAbout": [
      "Canadian Real Estate Market",
      "Toronto Real Estate",
      "Vancouver Real Estate", 
      "Calgary Real Estate",
      "Montreal Real Estate",
      "Home Buying Process",
      "Property Investment",
      "Market Analysis"
    ],
    "award": "500+ Successful Home Sales",
    "yearsOfExperience": "10+",
    "sameAs": [
      "https://linkedin.com/in/hardikpatelrealtor",
      "https://instagram.com/hardikpatelrealtor", 
      "https://facebook.com/hardikpatelrealtor"
    ],
    "offers": {
      "@type": "Offer",
      "name": "Free Real Estate Consultation",
      "description": "Complimentary consultation for home buyers and sellers",
      "price": "0",
      "priceCurrency": "CAD"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
