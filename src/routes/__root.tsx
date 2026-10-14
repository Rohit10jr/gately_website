import { createRootRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/components/Home/Main";
import UmamiScript from "@/components/Landing/Umami";

const rootComponent =
  process.env.NODE_ENV === "local"
    ? AppLayout
    : () => (
        <>
          <UmamiScript />
          <Outlet />
        </>
      );
export const Route = createRootRoute({
  component: rootComponent,
  notFoundComponent: () => (
    <div className="flex flex-col items-center mt-8" id="error-page">
      <h1>Oops!</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  ),
});
