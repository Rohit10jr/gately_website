import { createRootRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/components/Home/Main";
import NotFound from "@/components/Landing/NotFound";

const rootComponent = process.env.NODE_ENV === "local" ? AppLayout : Outlet;
export const Route = createRootRoute({
  component: rootComponent,
  notFoundComponent: NotFound,
});
