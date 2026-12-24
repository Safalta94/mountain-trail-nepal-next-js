import { NextResponse, type NextRequest } from "next/server";
import { slugExists } from "@/lib/api/slug-exists";

// Pages in app/ with a one-part path. Add new ones here, or they return 404.
const STATIC_PAGES = new Set([
  "blogs",
  "contact",
  "destinations",
  "experiences",
  "faq",
  "privacy-policy",
  "responsible-tourism",
  "team",
  "traveler-reviews",
  "why-choose-us",
]);

// app/[slug] starts streaming with status 200 before it knows if the slug
// exists, so unknown slugs are sent to the 404 page here.
export async function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.replace(/^\/|\/$/g, "");
  if (!segment || STATIC_PAGES.has(segment)) return NextResponse.next();

  try {
    if (await slugExists(decodeURIComponent(segment))) {
      return NextResponse.next();
    }
  } catch (error) {
    // The CMS didn't answer: let the page handle it. A URIError means the
    // address itself is broken, so that is a 404.
    if (!(error instanceof URIError)) return NextResponse.next();
  }

  // No route matches a path with two parts, so Next.js returns a real 404.
  return NextResponse.rewrite(new URL("/not-found/page", request.url));
}

export const config = {
  matcher: [
    {
      // One-part paths, without files (they contain a dot).
      source: "/:slug([^/.]+)",
      // Links clicked or prefetched on the site don't need a status code.
      missing: [
        { type: "header", key: "rsc" },
        { type: "header", key: "next-router-prefetch" },
      ],
    },
  ],
};
