import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteLayout } from "@components/Layouts/SiteLayout";

export const Route = createFileRoute("/_landing")({
  component: function LandingLayout() {
    return (
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    );
  },
});
