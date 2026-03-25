import { createFileRoute } from "@tanstack/react-router";
import GetStarted from "@components/Landing/GetStarted";

export const Route = createFileRoute("/signup")({
  component: GetStarted,
});
