import { useState } from "react";
import { Search, Plus, Filter, MoreVertical } from "lucide-react";

import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/Dropdown-Menu";

import {
  useGetAllUsersByMemberQuery,
  useActivateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation
} from "../redux/features/users/usersApi";
import { AddUserDialog } from "./AddUserDialog";
import { EditUserDialog } from "./EditUserDialog";
import { ViewUserDialog } from "./ViewUserDialog";
import UserShimmer, { BooksMobileSkeleton } from "../components/common/Shimmer";
import { useNormalizeResponse } from "../customHooks/useNormalizeResponse";
import toast from "react-hot-toast";
import { useAddUserMutation } from "../redux/features/users/usersApi";
export function UsersPage() {
  const {
    data: allUsers = [],
    isLoading: isAllUsersLoading,
    isError: isAllUsersError,
  } = useGetAllUsersByMemberQuery();

  const [updateUser, { isLoading: isUpdateUserLoading }] =
    useUpdateUserMutation();

    const [deleteuser, { isLoading: isDeleteUserLoading }] =
    useDeleteUserMutation();

  const [selectedUser, setSelectedUser] = useState(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const [activateUser] = useActivateUserMutation();

  const formattedUser = useNormalizeResponse(allUsers?.data);

  const [users, setUsers] = useState([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [addUser, { isLoading: isAddUserLoading, isError: isAddUserError }] =
    useAddUserMutation();

  /* Sync API data to local state */
  if (users.length === 0 && allUsers.length > 0) {
    setUsers(allUsers);
  }

  /* ---------------- handlers ---------------- */

  const handleAddUser = async (newUser) => {
    try {
      const response = await addUser(newUser).unwrap();
      setUsers((prev) => [...prev, response.data || response]);
      toast.success("User added successfully");
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || "Failed to add user");
    }
  };

  const handleDeleteUser = async (userId) => {

     try {
      const response = await deleteuser(userId).unwrap();
      setUsers((prev) => [...prev, response.data || response]);
      toast.success("User Deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || "Failed to delete user");
    }
    finally{
      setShowConfirmModal(false)
    }
  };

  const handleToggleStatus = async (userId, active) => {
    try {
      let res = await activateUser({ userId, active }).unwrap();
      toast.success(
        `User is successfully ${active ? "activated" : "suspended"}`
      );
    } catch (error) {
      toast.error("Failed to update user status");
    }
  };

  const handleUpdateUser = async (updatedUser) => {
    try {
      const payload = {
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        empId: updatedUser.empId,
        active: updatedUser.active,
      };

      await updateUser({
        userId: updatedUser.id,
        data: payload,
      }).unwrap();

      toast.success("User updated successfully");
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || "Failed to update user");
    }
  };

  /* ---------------- filtering ---------------- */

  const filteredUsers = formattedUser?.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ---------------- UI ---------------- */

  return (
    <div className=" md:p-8 p-2 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Users</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage library members
          </p>
        </div>

        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowAddDialog(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="hidden md:block overflow-x-auto">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900/50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left">User</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Role</th>
                  <th className="px-6 py-3 text-left">Joining Date</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {isAllUsersLoading ? (
                  <UserShimmer row={5} col={6} />
                ) : !isAllUsersLoading && filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-6 text-center text-gray-500"
                    >
                      No users found
                    </td>
                  </tr>
                ) : (
                  !isAllUsersLoading &&
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-blue-100 text-blue-700">
                              {user.name
                                ?.split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-gray-900 dark:text-white">
                            {user.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-gray-600">{user.email}</td>

                      <td className="px-6 py-4 text-gray-600">{user.role}</td>

                      <td className="px-6 py-4 text-gray-600">
                        {user?.joinDate}
                      </td>

                      <td className="px-6 py-4">
                        <Badge
                          className={
                            user.status == "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        >
                          {user.status == "Active" ? "Active" : "Suspended"}
                        </Badge>
                      </td>

                      <td className="px-6 py-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedUser(user);
                                setShowViewDialog(true);
                              }}
                            >
                              View Profile
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedUser(user);
                                setShowEditDialog(true);
                              }}
                            >
                              Edit
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() =>
                                handleToggleStatus(
                                  user.id,
                                  user.status !== "Active"
                                )
                              }
                            >
                              {user.status == "Active" ? "Suspend" : "Activate"}
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                setSelectedUser(user)
                                setShowConfirmModal(true)
                              }
                              }
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y">
          {isAllUsersLoading ? (
            <BooksMobileSkeleton />
          ) : filteredUsers.length === 0 ? (
            <div className="p-6 text-center text-gray-500">No users found</div>
          ) : (
            filteredUsers.map((user) => (
              <div key={user.id} className="p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {user.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedUser(user);
                          setShowViewDialog(true);
                        }}
                      >
                        View Profile
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedUser(user);
                          setShowEditDialog(true);
                        }}
                      >
                        Edit
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() =>
                          handleToggleStatus(user.id, user.status !== "Active")
                        }
                      >
                        {user.status == "Active" ? "Suspend" : "Activate"}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex flex-wrap gap-4 text-sm">
                  <Badge
                    variant="outline"
                    className={`border-1 opacity-50 ${
                      user.role === "MEMBER"
                        ? "border-yellow-200"
                        : "border-red-300"
                    }`}
                  >
                    {user.role}
                  </Badge>
                  <Badge
                    className={
                      user.status == "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                  >
                    {user.status == "Active" ? "Active" : "Suspended"}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Dialog */}
      <AddUserDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAddUser={handleAddUser}
        isAddUserLoading={isAddUserLoading}
      />

      <ViewUserDialog
        open={showViewDialog}
        onOpenChange={setShowViewDialog}
        user={selectedUser}
      />

      <EditUserDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        user={selectedUser}
        onUpdateUser={handleUpdateUser}
        isUpdateUserLoading={isUpdateUserLoading}
      />

      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Delete
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              Are you sure you want to Delete the User?
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={()=> handleDeleteUser(selectedUser.id)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

    
  );
}


