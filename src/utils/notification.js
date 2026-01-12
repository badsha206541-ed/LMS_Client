function getNotificationType(title) {
  if (title.toLowerCase().includes("borrow")) return "borrow";
  if (title.toLowerCase().includes("overdue")) return "overdue";
  if (title.toLowerCase().includes("due")) return "due";
  if (title.toLowerCase().includes("return")) return "returned";
  return "info";
}

function timeAgo(dateString) {
  const now = new Date();
  const past = new Date(dateString);
  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600)
    return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

export { getNotificationType, timeAgo };