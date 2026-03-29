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
import { MemberHome } from "./components/member/MemberHome/MemberHome.jsx";
import { BrowseBooksPage } from "./components/member/BrowseBooksPage";
import { MyBooksPage } from "./components/member/MyBooksPage";
import { HistoryPage } from "./components/member/HistoryPage";
import { MemberSettingsPage } from "./components/member/MemberSettingsPage";
import { LibrarianHome } from "./components/librarian/Home/LibrarianHome";
import { BooksPage } from "./pages/BooksPage";
import { BorrowedBooksPage } from "./pages/BorrowedBooksPage";
import { MembersPage } from "./components/librarian/MembersPage";
import { IssueReturnPage } from "./components/librarian/IssueReturnPage";
import { Dashboard } from "./pages/Dashboard";
import { UsersPage } from "./pages/UsersPage";
import { ReportsPage } from "./components/admin/ReportsPage";
import { ManageBooks } from "./pages/ManageBooks.jsx";
import { PendingRequests } from "./components/librarian/PendingRequest.jsx";
import { SettingsPage as NewSettings } from "./components/member/settings/SettingsPage.jsx";
import { NotificationsPage } from "./pages/Notifications/NotificationsPage.jsx";
import { GlobalAlert } from "./components/common/GlobalAlert";
import MascotLogin from "./components/login/MascotLogin.jsx";
import { AboutTeamPage } from "./pages/AboutTeamPage.jsx";
import { WelcomePage } from "./pages/WelcomePage";
import { RegistrationInfoPage } from "./pages/RegistrationInfoPage";
import { LearningPage } from "./components/member/LearningPage.jsx";
import ForgotPassword from "./components/login/FogotPassword.jsx";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<RouterErrorPage />}>
      {/* Default Route */}
      <Route index element={<Navigate to="/welcome" replace />} />
      {/* Public Routes */}
      <Route element={<GuestRoute />}>
        <Route path="login" element={<MascotLogin />} />
        <Route path="2fa" element={<TwoFactorAuth />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="welcome" element={<WelcomePage />} />
        <Route path="register-info" element={<RegistrationInfoPage />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute requiredRoles={["admin"]} />}>
        <Route path="admin" element={<AdminDashboard />}>
          <Route index element={<Dashboard />} />
          <Route path="books" element={<BooksPage />} />
          <Route path="borrowed" element={<BorrowedBooksPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<NewSettings />} />
          {/* <Route path="teams" element= {<AboutTeamPage/>} /> */}
        </Route>
      </Route>

      {/* Librarian Routes */}
      <Route element={<ProtectedRoute requiredRoles={["librarian"]} />}>
        <Route path="librarian" element={<LibrarianDashboard />}>
          <Route index element={<LibrarianHome />} />
          <Route path="books" element={<BooksPage />} />
          <Route path="borrowed" element={<BorrowedBooksPage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="pending-requests" element={<PendingRequests />} />
          <Route path="issue-return" element={<IssueReturnPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<NewSettings />} />
          {/* <Route path="teams" element= {<AboutTeamPage/>} /> */}
        </Route>
      </Route>

      {/* Member Routes */}
      <Route element={<ProtectedRoute requiredRoles={["member"]} />}>
        <Route path="member" element={<MemberDashboard />}>
          <Route index element={<MemberHome />} />
          <Route path="browse" element={<BrowseBooksPage />} />
          <Route path="my-books" element={<MyBooksPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="settings" element={<NewSettings />} />
          <Route path="teams" element={<AboutTeamPage />} />
          <Route path="learning" element={<LearningPage />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Route>,
  ),
);
