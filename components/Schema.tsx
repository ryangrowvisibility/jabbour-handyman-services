export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Jabbour Handyman Services",
    "@id": "https://jabbour-handyman-services.com",
    telephone: "+1-209-271-3371",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Stockton",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: "Stockton, CA and surrounding neighborhoods",
    founder: { "@type": "Person", name: "Charlie Jabbour" },
    sameAs: [
      "https://nextdoor.com/pages/jabbour-handyman-services-stockton-ca/",
      "https://www.facebook.com/p/Jabbour-Handyman-Services-100057644461468/",
      "https://www.visitstockton.org/directory/jabbour-handyman-services/",
    ],
    knowsAbout: [
      "Full Home Remodels",
      "Dry Rot Repair",
      "Siding Replacement",
      "Roof Repairs",
      "Fence Repair",
      "Bathroom Remodeling",
      "Walkway Installation",
      "Window Closure with Stucco Work",
      "Porch Board Replacement",
      "Plumbing",
      "Tree Trimming",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
