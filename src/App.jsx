import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "./layout/Layout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import GuestRoute from "./components/common/GuestRoute";

import LoginPage from "./components/login/Login";
import { TwoFactorAuth } from "./pages/TwoFactorAuth";
import AdminDashboard from "./components/admin/AdminDashboard";
import MemberDashboard from "./components/member/MemberDashboard";
import { LibrarianDashboard } from "./components/librarian/LibrarianDashboard";
import RouterErrorPage from "./RouterErrorPage";
export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<RouterErrorPage />}>
      {/* Default Route */}
      <Route index element={<Navigate to="/login" replace />} />
      {/* Public Routes */}
      <Route element={<GuestRoute />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="2fa" element={<TwoFactorAuth />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute requiredRoles={["admin"]} />}>
        <Route path="admin" element={<AdminDashboard />} />
      </Route>

      {/* Member Routes */}
      <Route element={<ProtectedRoute requiredRoles={["member"]} />}>
        <Route path="member" element={<MemberDashboard />} />
      </Route>

      {/* Librarian Routes */}
      <Route element={<ProtectedRoute requiredRoles={["librarian"]} />}>
        <Route path="librarian" element={<LibrarianDashboard />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Route>
  )
);
