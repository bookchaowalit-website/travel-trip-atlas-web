import { describe, expect, it } from "vitest";
import { routes } from "@/lib/trip-atlas";
import { SITE_URL } from "@/lib/site";
import { socialCard } from "@/lib/social-card";

// SITE_URL can come from NEXT_PUBLIC_SITE_URL, so expect what the helper gives for that origin
// (the image card on the https production default; og.test.ts pins the helper itself).
const CARD = socialCard(String(SITE_URL));
import { generateMetadata } from "../app/routes/[id]/page";

describe("route pages share their own card", () => {
  it("gives every route its own Open Graph url, title and text plus the card image", async () => {
    for (const route of routes) {
      const meta = await generateMetadata({ params: Promise.resolve({ id: route.id }) });
      expect(meta.openGraph).toMatchObject({ url: `/routes/${route.id}`, title: `${route.name} | Trip Atlas`, description: meta.description, ...CARD.openGraph });
      expect(meta.twitter).toMatchObject(CARD.twitter);
      expect(meta.twitter).not.toHaveProperty("title");
    }
  });

  it("returns no metadata for an unknown route", async () => {
    expect(await generateMetadata({ params: Promise.resolve({ id: "missing" }) })).toEqual({});
  });
});
