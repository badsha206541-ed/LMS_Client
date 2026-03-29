import { useState } from "react";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  DollarSign,
  UserRoundX,
  ActivityIcon,
} from "lucide-react";
import { Button } from "../ui/Button";
import { ChartSkeleton } from "../common/skeleton/ChartSkeleton";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { useEffect } from "react";
import ReportsPageSkeleton from "../common/skeleton/ReportsPageSkeleton";
import { ComingSoonWrapper } from "../common/ComingSoonWrapper";
import {
  useGetBooksByCategoryQuery,
  useGetMonthlyActivityQuery,
  useGetReportsOverviewQuery,
} from "../../redux/features/users/usersApi";
import { useNormalizeResponse } from "../../customHooks/useNormalizeResponse";

const monthlyData = [
  { month: "Jan", borrowed: 145, returned: 132, newMembers: 23 },
  { month: "Feb", borrowed: 167, returned: 149, newMembers: 31 },
  { month: "Mar", borrowed: 189, returned: 178, newMembers: 28 },
  { month: "Apr", borrowed: 201, returned: 192, newMembers: 35 },
  { month: "May", borrowed: 234, returned: 221, newMembers: 42 },
  { month: "Jun", borrowed: 256, returned: 238, newMembers: 38 },
];

const categoryData = [
  { color: "#3B82F6" },
  { color: "#10B981" },
  { color: "#F59E0B" },
  { color: "#EF4444" },
  { color: "#8B5CF6" },
];

const revenueData = [
  { month: "Jan", revenue: 2400 },
  { month: "Feb", revenue: 2800 },
  { month: "Mar", revenue: 3200 },
  { month: "Apr", revenue: 3600 },
  { month: "May", revenue: 4100 },
  { month: "Jun", revenue: 4500 },
];

export function ReportsPage() {
  const [loading, setLoading] = useState(false);

  const { data: reportsOverview, isLoading: isReportsLoading } =
    useGetReportsOverviewQuery();
  const { data: monthlyActivity, isLoading: isMonthlyActivityLoading } =
    useGetMonthlyActivityQuery();

  const { data: booksByCategory, isLoading: isBooksByCategoryLoading } =
    useGetBooksByCategoryQuery();
  const formattedMonthlyActivity = monthlyActivity?.data;
  const formattedBooksByCategory = useNormalizeResponse(booksByCategory?.data);

  const formattedReportsOverview = reportsOverview?.data;

  return (
    <>
      {loading && <ReportsPageSkeleton />}
      {!loading && (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-gray-900 dark:text-white mb-1">
                Reports & Analytics
              </h1>
              <p className="text-gray-500 dark:text-gray-400">
                Comprehensive library insights
              </p>
            </div>
            <ComingSoonWrapper message="Reports Export are coming soon 🚀">
              <div
                className="
      w-full flex items-center gap-3 px-4 py-3 rounded-lg
      text-gray-400 dark:text-gray-500
      cursor-not-allowed
    "
                title="Coming soon"
              >
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </ComingSoonWrapper>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 dark:text-gray-400">
                  In-Active Users
                </span>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <UserRoundX className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">
                {formattedReportsOverview?.inActiveUsers}
              </p>
              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span>+12.5%</span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 dark:text-gray-400">
                  Books Borrowed
                </span>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">
                {formattedReportsOverview?.booksBorrowed}
              </p>
              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span>+8.2%</span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 dark:text-gray-400">
                  New Members
                </span>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">
                {formattedReportsOverview?.newMembers}
              </p>
              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span>+15.3%</span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 dark:text-gray-400">
                  Re-Stock
                </span>
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <ActivityIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
              <p className="text-gray-900 dark:text-white mb-1">
                {formattedReportsOverview?.lessBooks}
              </p>
              <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
                <TrendingDown className="w-4 h-4" />
                <span>-2.1%</span>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {isMonthlyActivityLoading ? (
              <ChartSkeleton />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <h3 className="text-gray-900 dark:text-white mb-4">
                  Monthly Activity
                </h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={formattedMonthlyActivity}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#374151"
                      opacity={0.1}
                    />
                    <XAxis dataKey="label" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Bar
                      dataKey="borrowCount"
                      fill="#3B82F6"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="returnCount"
                      fill="#10B981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            {isBooksByCategoryLoading ? (
              <ChartSkeleton />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors">
                <h3 className="text-gray-900 dark:text-white mb-4">
                  Books by Category
                </h3>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={formattedBooksByCategory}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ genre, percent }) =>
                          `${genre} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {formattedBooksByCategory.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              "#" +
                              Math.floor(Math.random() * 0xffffff)
                                .toString(16)
                                .padStart(6, "0")
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1F2937",
                          border: "none",
                          borderRadius: "8px",
                          color: "#fff",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
            <h3 className="text-gray-900 dark:text-white mb-4">
              Revenue Trend
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={revenueData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#374151"
                  opacity={0.1}
                />
                <XAxis dataKey="month" stroke="#9CA3AF" />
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
                  dataKey="revenue"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: "#10B981", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div> */}
        </div>
      )}
    </>
  );
}
