import { useAppSelector } from "../../redux/hooks";
import { MemberSidebar } from "../member/Sidebar";
import { Sidebar as LibrarianSidebar } from "../librarian/LibrarianSidebar";
import { Sidebar as AdminSidebar } from "../admin/AdminSideBar";

export function RoleSidebar() {
  const { user } = useAppSelector((state) => state.auth);

  if (!user) return null; // or a skeleton
  console.log("Rendering RoleSidebar for role:", user.role);

  switch (user.role.toLowerCase()) {
    case "member":
      return <MemberSidebar />;
    case "librarian":
      return <LibrarianSidebar />;
    case "admin":
      return <AdminSidebar />;
    default:
      return null;
  }
}
