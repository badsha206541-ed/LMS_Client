import {
  BookOpen,
  Users,
  AlertCircle,
  TrendingUp,
  Search,
  Bell,
  User,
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
import { Input } from "../components/ui/Input";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { useAppSelector } from "../redux/hooks";
import {
  useGetDashboardStatsQuery,
  useGetDueSoonListQuery,
} from "../redux/features/dashboard/dashboardApi";
const borrowerActivityData = [
  { name: "Jan", value: 45 },
  { name: "Feb", value: 52 },
  { name: "Mar", value: 48 },
  { name: "Apr", value: 61 },
  { name: "May", value: 55 },
  { name: "Jun", value: 67 },
];

const pageCarriersData = [
  { name: "Jan", value: 120 },
  { name: "Feb", value: 145 },
  { name: "Mar", value: 160 },
  { name: "Apr", value: 178 },
  { name: "May", value: 190 },
  { name: "Jun", value: 198 },
];

const overdueList = [
  { id: 1, name: "Roman Jacoby", book: "The Lord of the Rings", days: "3 day" },
  {
    id: 2,
    name: "Dieuwertje Freire/Vergara",
    book: "Pride and Prejudice",
    days: "6 day",
  },
  { id: 3, name: "Helvia Spada", book: "To Kill a Mockingbird", days: "2 day" },
];

const dueInWeek = [
  {
    id: 1,
    name: "Berlin Margaryan",
    book: "The Catcher in the Rye",
    days: "6 day",
  },
  {
    id: 2,
    name: "Lutfhundazlile Hofling",
    book: "The Great Gatsby",
    days: "5 day",
  },
  { id: 3, name: "Zachkeosakho Mateo", book: "1984", days: "4 day" },
];

const dueWeekList = [
  { id: 1, name: "Meridionalis Ruiz", days: "4 day" },
  { id: 2, name: "Áedh kór Mbhonde", days: "3 day" },
  { id: 3, name: "Marielle Blakemore", days: "2 day" },
];

export function Dashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const { data } = useGetDashboardStatsQuery();
  const { data: dueSoonData } = useGetDueSoonListQuery();
  console.log("Due Soon Data:", dueSoonData);

  const name = user?.name || "User";
  const avatarName = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Hello, {name}!</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Welcome back to your dashboard
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search"
              className="pl-10 w-64 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            />
          </div>
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <Avatar>
            <AvatarFallback className="bg-blue-600 text-white">
              {avatarName}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Total Books
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.totalBooks}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Books Borrowed
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.borrowedBooks}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">Overdue</span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.overdueBooks}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Active Members
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.activeUsers}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <h3 className="text-gray-900 dark:text-white mb-4">
            Borrower Activity
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={borrowerActivityData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#374151"
                opacity={0.1}
              />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3B82F6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <h3 className="text-gray-900 dark:text-white mb-4">Page Carriers</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={pageCarriersData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#374151"
                opacity={0.1}
              />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3B82F6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lists */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">Overdue List</h3>
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              See all
            </button>
          </div>
          <div className="space-y-4">
            {dueSoonData?.map((item) => (
              <div
                key={item.borrowId}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      {item.memberName
                        .split(" ")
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
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">Due in a Week</h3>
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              See all
            </button>
          </div>
          <div className="space-y-4">
            {dueWeekList.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      {item.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-gray-900 dark:text-white">{item.name}</p>
                  </div>
                </div>
                <span className="text-gray-500 dark:text-gray-400">
                  {item.days}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
