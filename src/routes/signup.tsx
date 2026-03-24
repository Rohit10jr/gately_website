import { createFileRoute } from "@tanstack/react-router";
import Signup from "@components/Landing/Signup";

export const Route = createFileRoute("/signup")({
  component: Signup,
});
