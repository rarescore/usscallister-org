import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/info")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
