import { createFileRoute } from "@tanstack/react-router";
import Contact from "@components/Landing/Contact";

export const Route = createFileRoute("/_landing/contact")({
  component: Contact,
});
