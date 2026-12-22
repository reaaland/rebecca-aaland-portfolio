import type { Metadata } from "next";

export const SITE_URL = "https://rebeccaiaaland.com";

const SITE_NAME = "Aaland Web Design & Business Solutions";
const SOCIAL_IMAGE_ALT =
  "Aaland Web Design & Business Solutions — professional web development, custom digital solutions, and technical support";

type PageMetadataInput = {
  title: string;
  description: string;
  path: `/${string}`;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: title.includes("Rebecca Aaland") ? title : `${title} | Aaland` },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SOCIAL_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
