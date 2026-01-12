import { AlertCircle, CheckCircle, Info, Clock } from "lucide-react";

export function NotificationIcon({ type }) {
  switch (type) {
    case "overdue":
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    case "returned":
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    case "due":
      return <Clock className="w-5 h-5 text-yellow-600" />;
    case "borrow":
      return <CheckCircle className="w-5 h-5 text-purple-600" />;
    default:
      return <Info className="w-5 h-5 text-blue-600" />;
  }
}
