import {
  BookOpen,
  Users,
  AlertCircle,
  TrendingUp,
  Search,
  Bell,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useNotificationBadges } from "../customHooks/useUnreadNotifications";
import { ChartSkeleton } from "../components/common/skeleton/ChartSkeleton";
import { Input } from "../components/ui/Input";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { useAppSelector, useAppNavigate } from "../redux/hooks";
import {
  useGetDashboardStatsQuery,
  useGetDueSoonListQuery,
  useGetOverdueBooksQuery,
  useGetBorrowerActivityQuery,
  useGetMemberActivityQuery,
} from "../redux/features/dashboard/dashboardApi";
import { useNormalizeResponse } from "../customHooks/useNormalizeResponse";
import toast from "react-hot-toast";
import { DashboardSkeleton } from "../components/common/skeleton/DashboardSkeleton";
import { Badge } from "../components/ui";
import useGreeting from "../customHooks/useGreeting";
/* Charts mock data */

const pageCarriersData = [
  { name: "Jan", value: 120 },
  { name: "Feb", value: 145 },
  { name: "Mar", value: 160 },
  { name: "Apr", value: 178 },
  { name: "May", value: 190 },
  { name: "Jun", value: 198 },
];

const dueWeekList = [
  { id: 1, name: "Meridionalis Ruiz", days: "4 day" },
  { id: 2, name: "Áedh kór Mbhonde", days: "3 day" },
  { id: 3, name: "Marielle Blakemore", days: "2 day" },
];

export function Dashboard() {
  const greeting = useGreeting();
  const user = useAppSelector((state) => state.auth.user);
  const { data, isLoading } = useGetDashboardStatsQuery();
  const {
    data: overDueList,
    isLoading: isOverDueLoading,
    isError: isOverdueError,
  } = useGetOverdueBooksQuery();

  const {
    data: dueSoonList,
    isLoading: isDueSoonLoading,
    isError: isDueSoonError,
  } = useGetDueSoonListQuery();

  const { data: borrowerActivityData, isLoading: isBorrowerActivityLoading } =
    useGetBorrowerActivityQuery();

  const { data: memberData, isLoading: isMemberDataLoading } =
    useGetMemberActivityQuery();

  const formattedOverDue = useNormalizeResponse(overDueList);
  const formattedDueSoon = useNormalizeResponse(dueSoonList);
  const formattedBorrowerActivityData = useNormalizeResponse(
    borrowerActivityData?.data,
  );
  const formattedmemberData = useNormalizeResponse(memberData?.data);
  const { notificationCount } = useNotificationBadges();
  const hasUnread = notificationCount > 0;
  const name = user?.name || "User";
  const avatarName = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <>
      {isLoading && <DashboardSkeleton />}
      <div className="md:p-8 p-4 pt-1 bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-gray-900 dark:text-white">Hello, {name}!</h1>
            <p className="text-gray-500 dark:text-gray-400">
              {greeting}, Welcome back to your dashboard
            </p>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell
              hasUnread={hasUnread}
              unreadCount={notificationCount}
            />
            <Profile avatarName={avatarName} />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            label="Total Books"
            value={data?.totalBooks}
            color="blue"
          />
          <StatCard
            icon={TrendingUp}
            label="Books Borrowed"
            value={data?.borrowedBooks}
            color="green"
          />
          <StatCard
            icon={AlertCircle}
            label="Overdue"
            value={data?.overdueBooks}
            color="red"
          />
          <StatCard
            icon={Users}
            label="Active Members"
            value={data?.activeUsers}
            color="cyan"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {isBorrowerActivityLoading ? (
            <ChartSkeleton />
          ) : (
            <Chart
              title="Borrower Activity"
              data={formattedBorrowerActivityData}
            />
          )}
          {isMemberDataLoading ? (
            <ChartSkeleton />
          ) : (
            <Chart title="Member Carriers" data={formattedmemberData} />
          )}
        </div>

        {/* Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overdue */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border">
            <h3 className="mb-4 text-gray-900 dark:text-white">Overdue List</h3>

            <div className="space-y-4">
              {isOverdueError &&
                toast.error("Something went wrong while getting overdue list")}
              {!isOverDueLoading && formattedOverDue.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No Overdue 🎉
                </p>
              )}
              {!isOverDueLoading &&
                formattedOverDue.length > 0 &&
                formattedOverDue?.map((item) => (
                  <div
                    key={item.transactionId}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {item?.borrowerName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div>
                        <p className="text-gray-900 dark:text-white">
                          {item.borrowerName}
                        </p>
                        <p className="text-gray-500 dark:text-gray-400">
                          {item.bookTitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-red-500 dark:text-red-400">
                      {item.daysOverdue} days
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Due in a Week */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border">
            <h3 className="mb-4 text-gray-900 dark:text-white">
              Due in a Week
            </h3>

            <div className="space-y-4">
              {isDueSoonError &&
                toast.error(
                  "Something went wrong while fetching Due in a Week",
                )}
              {isDueSoonError && <p className="red">Something went wrong</p>}
              {!isDueSoonLoading && formattedDueSoon.length > 0 ? (
                formattedDueSoon.map((item) => (
                  <div
                    key={item.borrowId}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {item.memberName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900 dark:text-white">
                          {item.memberName}
                        </p>
                        <p className="text-gray-500 dark:text-gray-400">
                          {item.bookTitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-gray-500 dark:text-gray-400">
                      {item.daysRemaining} days
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No pending Due Soon 🎉
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Reusable Components */
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border">
      <div className="flex items-center gap-3 mb-2">
        <div
          className={`w-10 h-10 bg-${color}-100 rounded-lg flex items-center justify-center`}
        >
          <Icon className={`w-5 h-5 text-${color}-600`} />
        </div>
        <span className="text-gray-500 dark:text-gray-400">{label}</span>
      </div>
      <p className="text-gray-900 dark:text-white">{value}</p>
    </div>
  );
}

function Chart({ title, data }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border">
      <h3 className="mb-4 text-gray-900 dark:text-white">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#3B82F6"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function NotificationBell({ hasUnread, unreadCount }) {
  const navigate = useAppNavigate();

  return (
    <button
      onClick={() => navigate("/admin/notifications")}
      className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
      {hasUnread && (
        <Badge className="relative -top-8 -right-3 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] bg-red-600 text-white rounded-full">
          {unreadCount}
        </Badge>
      )}
    </button>
  );
}

function Profile({ avatarName }) {
  const navigate = useAppNavigate();

  return (
    <Avatar onClick={() => navigate("/admin/settings")}>
      <AvatarFallback className="bg-green-600 text-white">
        {avatarName}
      </AvatarFallback>
    </Avatar>
  );
}
