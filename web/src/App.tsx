import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import GroupsBrowse from "./pages/GroupsBrowse";
import GroupDetail from "./pages/GroupDetail";
import CreateGroup from "./pages/CreateGroup";
import Join from "./pages/Join";
import Profile from "./pages/Profile";
import Privacy from "./pages/Privacy";

// Dev-only component preview; tree-shaken out of production builds.
const UiPreview = import.meta.env.DEV ? lazy(() => import("./dev/UiPreview")) : null;

export default function App() {
  const location = useLocation();
  if (UiPreview && location.pathname === "/dev/ui") {
    return (
      <Suspense fallback={null}>
        <UiPreview />
      </Suspense>
    );
  }
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy" element={<Privacy />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/groups/browse" element={<GroupsBrowse />} />
            <Route path="/groups/create" element={<CreateGroup />} />
            <Route path="/groups/:id" element={<GroupDetail />} />
            <Route path="/join" element={<Join />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route
            path="*"
            element={
              <div className="py-16 text-center text-ink-2">
                Page not found.
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
