import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-general-contractors");

export const Route = createFileRoute("/web-design-general-contractors")({
  head: () => serviceHead(service),
  component: GeneralContractorsPage,
});

function GeneralContractorsPage() {
  return <ServiceView service={service} />;
}
