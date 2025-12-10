import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Navigate,
} from "react-router-dom";

import Layout from "./layout/Layout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import LoginPage from "./components/login/Login";
import AdminDashboard from "./components/admin/AdminDashbooard";
import MemberDashboard from "./components/member/MemberDashboard";
import GuestRoute from "./components/common/GuestRoute";
export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Layout />}>
        {/* Public Route */}
        <Route element={<GuestRoute />}>
          <Route path="login" element={<LoginPage />} />
        </Route>
        {/* Admin Routes */}
        <Route
          element={
            <ProtectedRoute authentication={true} requiredRoles={["admin"]} />
          }
        >
          <Route path="admin" element={<AdminDashboard />} />
        </Route>

        {/* Member Routes */}
        <Route element={<ProtectedRoute requiredRoles={["member"]} />}>
          <Route path="member" element={<MemberDashboard />} />
        </Route>

        {/* Librarian Routes */}
        <Route element={<ProtectedRoute requiredRoles={["librarian"]} />}>
          {/* <Route path="member" element={<MemberDashboard />} /> */}
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" />} />

        {/* </Route> */}
      </Route>
    </>
  )
);
