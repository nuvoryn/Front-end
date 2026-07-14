import { createRouter, RouterProvider } from "@tanstack/react-router";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { routeTree } from "./routeTree.gen";

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// For SSR, use hydration if root element exists, otherwise create root
let rootElement = document.getElementById("root");
if (!rootElement) {
  rootElement = document.createElement("div");
  rootElement.id = "root";
  document.body.appendChild(rootElement);
}

// If the user reloads the page while on any section, force the URL to the hero section
try {
  const navEntries: any = (performance.getEntriesByType && performance.getEntriesByType('navigation')) || [];
  const navType = navEntries && navEntries.length ? navEntries[0].type : (performance as any).navigation?.type;
  const isReload = navType === 'reload' || navType === 1;
  if (isReload) {
    const target = '#home';
    if (location.hash !== target) {
      history.replaceState(null, '', location.pathname + target);
      // ensure initial scroll is at top
      window.scrollTo(0, 0);
    }
  }
} catch (e) {}

createRoot(rootElement).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
