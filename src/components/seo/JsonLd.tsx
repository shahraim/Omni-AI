import {
  siteConfig,
  buildWebApplicationSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildFaqSchema,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";

export function JsonLd() {
  const schemas = [
    buildWebApplicationSchema(),
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildFaqSchema(),
    buildSoftwareApplicationSchema(),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
