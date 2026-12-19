import { createContext, useContext, useState, type ReactNode } from "react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";

// TanStack <Link> and useLocation need a router: the story renders as the root route of
// an in-memory router. Links get real hrefs; clicking one changes nothing visible.
// The router is created once per story and gets the story through context: a new
// router on every render (e.g. a theme switch) never loads and leaves the canvas empty.
const StorySlot = createContext<ReactNode>(null);
const StoryOutlet = () => useContext(StorySlot);

export const StoryRouter = ({ children }: { children: ReactNode }) => {
  const [router] = useState(() =>
    createRouter({
      routeTree: createRootRoute({ component: StoryOutlet }),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    }),
  );
  return (
    <StorySlot.Provider value={children}>
      <RouterProvider router={router} />
    </StorySlot.Provider>
  );
};
