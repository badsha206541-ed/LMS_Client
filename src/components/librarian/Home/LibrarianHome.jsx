import { useAppSelector } from "../../../redux/hooks";
import {
  useGetLibrarianStatsQuery,
  useGetPendingReturnsQuery,
  useGetTodayActivityQuery
} from "../../../redux/features/dashboard/dashboardApi";

import { DashboardHeader } from "./DashboardHeader";
import { Stats } from "./Stats";
import { TodayActivity } from "./TodayActivity";
import { PendingReturns } from "./PendingReturns";
import { useNotificationBadges } from "../../../customHooks/useUnreadNotifications.js";


export function LibrarianHome() {
  const user = useAppSelector((state) => state.auth.user);
 const { notificationCount } = useNotificationBadges();
const hasUnread = notificationCount > 0;

  const {
    data: stats,
    isLoading: isStatsLoading,
    isError: isStatsError,
  } = useGetLibrarianStatsQuery(user?.userId);
  const {
    data: pendingReturns = [],
    isLoading: isPendingLoading,
    isError: isPendingError,
  } = useGetPendingReturnsQuery();

  const {
data: todayActivity, isLoading: isTodayActivityLoading
  } = useGetTodayActivityQuery();
  const avatarName =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("") || "U";

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <DashboardHeader
        user={user}
        avatarName={avatarName}
        unreadCount={notificationCount}
        hasUnread={hasUnread}
      />

      <Stats stats={stats} isLoading={isStatsLoading} isError={false} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TodayActivity activities={todayActivity} isLoading={isTodayActivityLoading} />
        <PendingReturns
          pendingReturns={pendingReturns}
          isLoading={isPendingLoading}
          isError={isPendingError}
        />
      </div>
    </div>
  );
}
