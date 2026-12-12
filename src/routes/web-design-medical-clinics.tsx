import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { getService } from "@/content/services";
import { serviceHead } from "@/lib/site-seo";

const service = getService("/web-design-medical-clinics");

export const Route = createFileRoute("/web-design-medical-clinics")({
  head: () => serviceHead(service),
  component: MedicalClinicsPage,
});

function MedicalClinicsPage() {
  return <ServiceView service={service} />;
}
