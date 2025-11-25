import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./redux/hooks";

import LoginPage from "./components/login/Login";
import {AdminDashboard} from "./components/admin/AdminDashbooard";
// import LibrarianDashboard from "./components/librarian/LibrarianDashboard";
import MemberDashboard from "./components/member/MemberDashboard";

export default function App() {
  const { user, token } = useAppSelector((state) => state.auth);

  const role = user?.role || "admin";

  const ProtectedRoute = ({ children, allow }) => {
    if (!token) return <Navigate to="/login" />;
    if (!allow.includes(role)) return <Navigate to="/login" />;
    return children;
  };

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allow={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Librarian Routes */}
      {/* <Route
        path="/librarian"
        element={
          <ProtectedRoute allow={["librarian"]}>
            <LibrarianDashboard />
          </ProtectedRoute>
        }
      /> */}

      {/* Member Routes */}
      {/* <Route
        path="/member"
        element={
          <ProtectedRoute allow={["member"]}>
            <MemberDashboard />
          </ProtectedRoute>
        }
      /> */}

      {/* Default */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
