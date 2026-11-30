import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RouteView } from "@/components/atlas-views";
import { routes } from "@/lib/trip-atlas";
import { SITE_URL } from "@/lib/site";
import { socialCard } from "@/lib/social-card";

const CARD = socialCard(String(SITE_URL));

type Props = { params: Promise<{ id: string }> };
const find = (id: string) => routes.find((route) => route.id === id);

export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((route) => ({ id: route.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = find((await params).id);
  if (!route) return {};
  const title = `${route.name} | Trip Atlas`;
  const description = `${route.stops.map((stop) => stop.city).join(", ")}: an illustrative ${route.nights} route.`;
  const url = `/routes/${route.id}`;
  // Without its own openGraph a route would share the home page's title, text and url.
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: "Bookchaowalit", title, description, ...CARD.openGraph },
    twitter: CARD.twitter,
  };
}

export default async function RoutePage({ params }: Props) {
  const route = find((await params).id);
  if (!route) notFound();
  return <RouteView route={route} routes={routes} />;
}
