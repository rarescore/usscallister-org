import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-airbnb-cleaning");

export const Route = createFileRoute("/web-design-airbnb-cleaning")({
  head: () => serviceHead(service),
  component: AirbnbCleaningPage,
});

function AirbnbCleaningPage() {
  return <ServiceView service={service} />;
}
