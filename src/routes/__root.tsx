import type { ReactNode } from "react";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import appCss from "@/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Silver-Autumn College of Technology | SACT" },
      {
        name: "description",
        content:
          "A tradition of learning. A future of possibility. Discover Silver-Autumn College of Technology.",
      },
      { property: "og:title", content: "Silver-Autumn College of Technology" },
      {
        property: "og:description",
        content: "Learn with purpose. Lead with distinction.",
      },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#7A1F2B" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700;900&display=swap",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Silver-Autumn College of Technology",
          alternateName: "SACT",
          description: "A tradition of learning. A future of possibility.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "SACT Knowledge Way, Autumn Gardens",
            addressLocality: "Ilaro",
            addressRegion: "Ogun State",
            addressCountry: "NG",
          },
          foundingDate: "1996",
          url: "https://sact.example.edu",
        }),
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
});

function RootComponent() {
  return (
    <RootDocument>
      <SiteShell>
        <Outlet />
      </SiteShell>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">SACT · PAGE NOT FOUND</span>
      <h1>This page is off the map.</h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <a className="button button-primary" href="/">
        Return to the homepage
      </a>
    </main>
  );
}

function ErrorPage({ error, reset }: { error: unknown; reset: () => void }) {
  const message =
    error instanceof Error ? error.message : "Please try again in a moment.";
  return (
    <main className="not-found">
      <span className="eyebrow">A MOMENTARY INTERRUPTION</span>
      <h1>We couldn't load this page.</h1>
      <p>{message}</p>
      <button className="button button-primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
