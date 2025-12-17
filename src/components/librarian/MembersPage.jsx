import { Search, Filter } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";

const members = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 234-567-8900",
    borrowed: 3,
    status: "Active",
  },
  {
    id: 2,
    name: "Emma Johnson",
    email: "emma.j@email.com",
    phone: "+1 234-567-8901",
    borrowed: 1,
    status: "Active",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "mbrown@email.com",
    phone: "+1 234-567-8902",
    borrowed: 2,
    status: "Active",
  },
  {
    id: 4,
    name: "Sarah Davis",
    email: "sarah.d@email.com",
    phone: "+1 234-567-8903",
    borrowed: 0,
    status: "Active",
  },
];

export function MembersPage() {
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Members</h1>
          <p className="text-gray-500 dark:text-gray-400">
            View and manage library members
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search members..."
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

        <div className="p-6">
          <div className="grid grid-cols-1 gap-4">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-gray-900 dark:text-white">
                      {member.name}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <p className="text-gray-500 dark:text-gray-400">
                        {member.email}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400">
                        {member.phone}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-gray-500 dark:text-gray-400">
                      Books Borrowed
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {member.borrowed}
                    </p>
                  </div>
                  <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                    {member.status}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-200 dark:border-gray-700"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
