import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-ecommerce-brands");

export const Route = createFileRoute("/web-design-ecommerce-brands")({
  head: () => serviceHead(service),
  component: EcommerceBrandsPage,
});

function EcommerceBrandsPage() {
  return <ServiceView service={service} />;
}
