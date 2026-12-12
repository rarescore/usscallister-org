import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-plumbing-contractors");

export const Route = createFileRoute("/web-design-plumbing-contractors")({
  head: () => serviceHead(service),
  component: PlumbingContractorsPage,
});

function PlumbingContractorsPage() {
  return <ServiceView service={service} />;
}
