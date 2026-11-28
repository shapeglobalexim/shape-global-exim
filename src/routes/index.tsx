import { createFileRoute } from "@tanstack/react-router";

import { ShapeGlobalHome } from "@/components/shape-global-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Import & Export Logistics | SHAPE GLOBAL EXIM" },
      {
        name: "description",
        content:
          "SHAPE GLOBAL EXIM coordinates air, ocean and road freight, import-export services, customs clearance and warehousing from Chennai, India.",
      },
      { property: "og:title", content: "Global Import & Export Logistics | SHAPE GLOBAL EXIM" },
      {
        property: "og:description",
        content:
          "Your trusted partner in global import and export logistics. We simplify international trade with reliable freight solutions and seamless supply chain coordination.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ShapeGlobalHome />;
}
