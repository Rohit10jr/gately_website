import { createFileRoute } from "@tanstack/react-router";
import Pricing from "@components/Landing/Pricing";

export const Route = createFileRoute("/_landing/pricing")({
  component: Pricing,
});
