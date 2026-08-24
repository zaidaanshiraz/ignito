import { createFileRoute } from "@tanstack/react-router";

import { ServicesSection } from "@/components/ServicesSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Premium Editing Services | DaVinci Resolve Post-Production" },
      {
        name: "description",
        content:
          "Advanced DaVinci Resolve 19 post-production, kinetic typography, motion graphics, and scroll-stopping short-form visuals.",
      },
      { property: "og:title", content: "Premium Editing Services" },
      {
        property: "og:description",
        content:
          "DaVinci Resolve 19 post-production, kinetic typography, and scroll-stopping visuals.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <h1 className="sr-only">Premium video editing services</h1>
      <ServicesSection />
    </main>
  );
}
