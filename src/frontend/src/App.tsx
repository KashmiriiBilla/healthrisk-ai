import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";

// ── Lazy page imports ──────────────────────────────────────────────────────
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("./pages/HomePage"));
const NewPatientPage = lazy(() => import("./pages/NewPatientPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const DeletePage = lazy(() => import("./pages/DeletePage"));

// ── Page loader fallback ───────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

// ── Auth guard ─────────────────────────────────────────────────────────────
function ProtectedLayout() {
  const { isAuthenticated, loginStatus } = useInternetIdentity();

  if (loginStatus === "initializing") {
    return <PageSkeleton />;
  }

  if (!isAuthenticated) {
    throw redirect({ to: "/" });
  }

  return (
    <Layout>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// ── Routes ─────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: Outlet,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <HomePage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: ProtectedLayout,
});

const dashboardIndexRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/",
  component: () => <ReportsPage />,
});

const newPatientRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/new",
  component: () => <NewPatientPage />,
});

const reportsRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/reports",
  component: () => <ReportsPage />,
});

const searchRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/search",
  component: () => <SearchPage />,
});

const deleteRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/delete",
  component: () => <DeletePage />,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  dashboardRoute.addChildren([
    dashboardIndexRoute,
    newPatientRoute,
    reportsRoute,
    searchRoute,
    deleteRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  return <RouterProvider router={router} />;
}
