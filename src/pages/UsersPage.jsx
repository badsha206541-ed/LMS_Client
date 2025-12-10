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

import { useGetAllUsersQuery } from "../redux/features/users/usersApi";

const users = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    memberSince: "2024-01-15",
    borrowed: 3,
    status: "Active",
  },
  {
    id: 2,
    name: "Emma Johnson",
    email: "emma.j@email.com",
    memberSince: "2024-03-22",
    borrowed: 1,
    status: "Active",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "mbrown@email.com",
    memberSince: "2023-11-08",
    borrowed: 2,
    status: "Suspended",
  },
  {
    id: 4,
    name: "Sarah Davis",
    email: "sarah.d@email.com",
    memberSince: "2024-05-10",
    borrowed: 0,
    status: "Active",
  },
  {
    id: 5,
    name: "James Wilson",
    email: "jwilson@email.com",
    memberSince: "2024-02-18",
    borrowed: 4,
    status: "Active",
  },
];

export function UsersPage() {
  const { data: allUsers, isLoading, error } = useGetAllUsersQuery();
  console.log(allUsers);
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Users</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage library members
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search users by name or email..."
                className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              />
            </div>
            <Button
              variant="outline"
              className="border-gray-200 dark:border-gray-700"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  User
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Member Since
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Books Borrowed
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {users.length < 0 ? (
                <h1> No User Found</h1>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-gray-900 dark:text-white">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {user.memberSince}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {user.borrowed}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="secondary"
                        className={
                          user.status === "Active"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-white dark:bg-gray-800"
                        >
                          <DropdownMenuItem className="dark:hover:bg-gray-700">
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="dark:hover:bg-gray-700">
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="dark:hover:bg-gray-700">
                            {user.status === "Active" ? "Suspend" : "Activate"}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 dark:hover:bg-gray-700">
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
    </div>
  );
}
