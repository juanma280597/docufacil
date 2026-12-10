import type { Metadata } from "next";

const SITE_NAME = "DocuFácil";

/**
 * Open Graph del layout se hereda entero en las subpáginas (Next no lo mezcla).
 * Cada página debe declarar el suyo, incluido el título absoluto: la plantilla
 * `%s | DocuFácil` no se aplica a `openGraph.title`.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_MX",
      url: path,
      siteName: SITE_NAME,
      title: { absolute: socialTitle },
      description,
    },
    twitter: {
      card: "summary",
      title: { absolute: socialTitle },
      description,
    },
  };
}
