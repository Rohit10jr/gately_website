import { RouterProvider, createRouter } from "@tanstack/react-router";
// Import the generated route tree
import { routeTree } from "./routeTree.gen";

import { closeSnackbar, SnackbarKey, SnackbarProvider } from "notistack";

const action = (snackbarId: SnackbarKey | undefined) => (
  <>
    <button className="px-2" onClick={() => closeSnackbar(snackbarId)}>
      Dismiss
    </button>
  </>
);

// Create a new router instance
const router = createRouter({
  routeTree,
  scrollRestoration: true,
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export const App = () => {
  return (
    <SnackbarProvider
      autoHideDuration={5000}
      maxSnack={5}
      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      action={action}
    >
      <RouterProvider router={router} />
    </SnackbarProvider>
  );
};
