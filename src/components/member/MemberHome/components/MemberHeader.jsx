export function MemberHeader({
  name,
  avatarName,
  hasUnread,
  unreadCount,
  onBell,
  onAvatar,
}) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-gray-900 dark:text-white">Welcome back, {name}!</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Discover your next great read
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBell}
          className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Bell className="w-5 h-5" />
          {hasUnread && (
            <Badge className="absolute -top-1 -right-1 bg-red-600 text-xs">
              {unreadCount}
            </Badge>
          )}
        </button>

        <Avatar onClick={onAvatar} className="cursor-pointer">
          <AvatarFallback>{avatarName}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
