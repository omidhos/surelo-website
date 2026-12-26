import { business, contact, team } from "./business";

const isPreview = process.env.CONTEXT === "deploy-preview" ||
  process.env.CONTEXT === "branch-deploy" || process.env.VERCEL_ENV === "preview" ||
  process.env.BRANCH === "develop" || process.env.VERCEL_GIT_COMMIT_REF === "develop";
const canonical = isPreview ? undefined : process.env.SITE_URL?.trim();
const host = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
const base = canonical || process.env.PREVIEW_URL || process.env.DEPLOY_PRIME_URL ||
  process.env.URL || (host && "https://" + host);

export const site = {
  title: "SURELO | International Trade & Product Sourcing Australia",
  origin: new URL(base || "http://localhost:3000").origin,
  indexable: !!canonical && canonical.startsWith("https://"),
  revision: process.env.COMMIT_REF || process.env.VERCEL_GIT_COMMIT_SHA,
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: business.name,
  foundingDate: String(business.foundingYear),
  url: site.origin,
  logo: site.origin + "/images/brand/surelo-transparent.png",
  description: business.description,
  email: contact.email,
  telephone: contact.phone,
  identifier: { "@type": "PropertyValue", propertyID: "ABN", value: business.abn },
  address: {
    "@type": "PostalAddress", addressLocality: "Sydney", addressRegion: "NSW",
    postalCode: "2067", addressCountry: "AU", streetAddress: contact.streetAddress,
  },
  member: team.map(({ name, role, image }) => ({
    "@type": "Person", name, jobTitle: role,
    ...(image && { image: site.origin + "/images/team/" + image }),
  })),
};
