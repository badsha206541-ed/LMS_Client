function MemberPageSkeletonDesktop() {
  return (
    <div className="space-y-4 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <tr className="animate-pulse">
          {/* Member Name */}
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            </div>
          </td>

          {/* Email */}
          <td className="px-6 py-4">
            <div className="space-y-2">
              <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </td>

          {/* Books */}
          <td className="px-6 py-4 text-center">
            <div className="h-4 w-6 mx-auto bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          {/* Status */}
          <td className="px-6 py-4">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </td>

          {/* Action */}
          <td className="px-6 py-4">
            <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>
        </tr>
      ))}
    </div>
  );
}

function MemberPageSkeletonMobile() {
  return (
    <div className="space-y-4 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg animate-pulse">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700" />

            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>

            <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </div>

          {/* Body */}
          <div className="space-y-2 mb-4">
            <div className="h-3 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-3 w-32 bg-gray-200 dark:bg-gray-700 rounded" />

            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-4 w-6 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>

          {/* Button */}
          <div className="h-8 w-full bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ))}
    </div>
  );
}

export { MemberPageSkeletonDesktop, MemberPageSkeletonMobile };
