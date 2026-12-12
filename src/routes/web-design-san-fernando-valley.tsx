import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-san-fernando-valley");

export const Route = createFileRoute("/web-design-san-fernando-valley")({
  head: () => serviceHead(service),
  component: ValleyPage,
});

function ValleyPage() {
  return <ServiceView service={service} />;
}
