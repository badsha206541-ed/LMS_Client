import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Trophy, Medal, Star, TrendingUp, User } from "lucide-react";

const Leaderboard = ({ users, currentUserProgress }) => {
  // Logic to sort users by points/completion
  const sortedUsers = [...users].sort((a, b) => b.points - a.points);

  const rankIcons = [
  <Trophy className="w-5 h-5 text-yellow-500" />, // 🥇
  <Medal className="w-5 h-5 text-gray-400" />,  // 🥈
  <Medal className="w-5 h-5 text-orange-600" />, // 🥉
  <Medal className="w-5 h-5 text-blue-500" />
];

const getRankIcon = (index) => {
  return (
    rankIcons[index] || (
      <span className="drop-shadow-sm text-sm font-bold text-gray-500 w-5 text-center hover:scale-110 transition-transform">
        {index + 1}
      </span>
    )
  );
};


  return (
    <Card className="overflow-hidden border-none shadow-xl bg-white dark:bg-gray-900">
      <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Skill Leaderboard
          </h3>
          <Badge className="bg-white/20 hover:bg-white/30 border-none text-white">
            This Month
          </Badge>
        </div>
        <p className="text-blue-100 text-sm">
          Top contributors in AEM Learning
        </p>
      </div>

      <div className="p-2">
        {sortedUsers.map((user, index) => (
          <div
            key={user.id}
            className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
              user.isCurrentUser
                ? "bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800"
                : "hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8">
                {getRankIcon(index)}
              </div>

              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden border-2 border-white dark:border-gray-800">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-full h-full p-2 text-gray-400" />
                  )}
                </div>
                {user.isCurrentUser && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                )}
              </div>

              <div>
                <p
                  className={`font-bold text-sm ${
                    user.isCurrentUser
                      ? "text-blue-700 dark:text-blue-400"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {user.name} {user.isCurrentUser && "(You)"}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user.role}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span className="font-black text-sm text-gray-900 dark:text-white">
                  {user.points}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold">
                XP Points
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 text-center">
        <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
          View Full Rankings
        </button>
      </div>
    </Card>
  );
};

export default Leaderboard;
