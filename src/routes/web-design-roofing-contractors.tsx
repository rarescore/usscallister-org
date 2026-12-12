import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-roofing-contractors");

export const Route = createFileRoute("/web-design-roofing-contractors")({
  head: () => serviceHead(service),
  component: RoofingContractorsPage,
});

function RoofingContractorsPage() {
  return <ServiceView service={service} />;
}
