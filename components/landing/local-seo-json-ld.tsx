const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Central Valley Helping Hands",
  slogan: "Supporting Our Community",
  description:
    "Central Valley Helping Hands is a community service group based in Manteca, California, focused on neighbors helping neighbors through kindness, compassion, and unity.",
  areaServed: [
    "Manteca",
    "Central Valley",
    "San Joaquin County",
    "Lathrop",
    "Stockton",
    "Tracy",
    "Ripon",
    "Modesto",
  ],
};

export function LocalSeoJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
  );
}
