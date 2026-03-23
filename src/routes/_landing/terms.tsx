import { createFileRoute } from "@tanstack/react-router";
import Terms from "@components/Landing/Terms";

export const Route = createFileRoute("/_landing/terms")({
  component: Terms,
});
