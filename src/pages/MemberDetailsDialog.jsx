import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/Badge";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { Mail, BookOpen, User, Calendar } from "lucide-react";
import { Separator } from "../components/ui/separator";
import { Button } from "../components/ui";

export function MemberDetailsDialog({ open, onOpenChange, member }) {
  if (!member) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          bg-white dark:bg-gray-800
          border border-gray-200 dark:border-gray-700
          w-[95vw] sm:w-full
          max-w-2xl
          max-h-[80vh]
          overflow-hidden
          p-0
          overflow-y-auto
        "
      >
        {/* Header */}
        <DialogHeader className="sticky top-0 z-10 bg-white dark:bg-gray-800 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <DialogTitle className="text-gray-900 dark:text-white">
            Member Details
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {/* Member Profile */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <Avatar className="h-20 w-20 shrink-0">
              <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-2xl">
                {member.memberName
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-gray-900 dark:text-white mb-1">
                {member.memberName}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-3">
                Member ID: {member.memberId}
              </p>

              <Badge
                className={
                  member.status === "Active"
                    ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                    : member.status === "Inactive"
                    ? "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400"
                    : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                }
              >
                {member.status}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4" />
              Contact Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <Mail className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Email
                  </p>
                  <p className="text-gray-900 dark:text-white break-all">
                    {member.memberEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <Calendar className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Join Date
                  </p>
                  <p className="text-gray-900 dark:text-white">
                    {member.joiningDate}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Borrowing Statistics */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Borrowing Statistics
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                label="Currently Borrowed"
                value={member.borrowedCount}
                color="blue"
              />
              <StatCard
                label="Books Read"
                value={member.totalBorrowed}
                color="green"
              />
              <StatCard
                label="Overdue"
                value={member.overdue}
                color="purple"
              />
            </div>
          </div>
        </div>
        <div className="
  sticky bottom-0 z-10
  bg-white dark:bg-gray-800
  border-t border-gray-200 dark:border-gray-700
  px-6 py-4
">
  <Button
    variant="outline"
    className="w-full sm:ml-auto"
    onClick={() => onOpenChange(false)}
  >
    Close
  </Button>
</div>
      </DialogContent>
    </Dialog>

  );
}

/* Reusable Stat Card */
function StatCard({ label, value, color }) {
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400",
    green:
      "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400",
    purple:
      "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400",
  };

  return (
    <div
      className={`flex flex-col justify-center items-center min-h-[110px] p-4 rounded-lg text-center ${colors[color]}`}
    >
      <p className="mb-1">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
