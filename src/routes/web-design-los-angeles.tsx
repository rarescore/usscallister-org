import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-los-angeles");

export const Route = createFileRoute("/web-design-los-angeles")({
  head: () => serviceHead(service),
  component: LosAngelesPage,
});

function LosAngelesPage() {
  return <ServiceView service={service} />;
}
