import { Avatar, AvatarFallback } from "../../ui/Avatar";
import { Badge } from "../../ui/Badge";
import { Button } from "../../ui/Button";
import { useNavigate } from "react-router-dom";
import { useSendReminderToReturnMutation } from "../../../redux/features/dashboard/dashboardApi";
import { showLoader, hideLoader } from "../../../redux/features/alert/loaderSlice";
import { useAppDispatch } from "../../../redux/hooks";
import toast from "react-hot-toast";

export function PendingReturns({ pendingReturns = [], isLoading, isError }) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [sendReminder] = useSendReminderToReturnMutation();


  const normalizeRequest = (pendingReturns) => {
    return Array.isArray(pendingReturns) ? pendingReturns : [];
  };


  pendingReturns = normalizeRequest(pendingReturns);
  const handleSendReminder = async (e, transactionId)=>{
    dispatch(showLoader())
    e.preventDefault();

    try {
      const res = await sendReminder(transactionId).unwrap();
      toast.success("A Reminder to return or Renew the Book has been send successfully")
    } catch (error) {
      toast.error("Send Reminder failed, please try after some time");
    }
    finally{
      dispatch(hideLoader())
    }
  } 

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900 dark:text-white">Pending Returns</h3>
        <button
          className="text-blue-600 dark:text-blue-400 hover:underline"
          onClick={() => navigate("/librarian/borrowed")}
        >
          See all
        </button>
      </div>

      {/* 🔄 Loader */}
      {isLoading && (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/2 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="h-3 w-2/3 bg-gray-200 dark:bg-gray-600 rounded" />
                </div>
              </div>
              <div className="h-8 w-full bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          ))}
        </div>
      )}

      {/* ❌ Error */}
      {isError && !isLoading && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load pending returns
        </p>
      )}

      {/* 📭 Empty */}
      {!isLoading && !isError && pendingReturns.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No pending returns 🎉
        </p>
      )}

      {/* ✅ Data */}
      {!isLoading &&
        !isError &&
        pendingReturns.map((item) => (
          <div
            key={item.transactionId}
            className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg mb-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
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

              <Badge
                variant="secondary"
                className={
                  item.dueLabel === "Today"
                    ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                    : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                }
              >
                {item.dueLabel}
              </Badge>
            </div>

            <Button
              size="sm"
              variant="outline"
              className="w-full mt-2 border-gray-200 dark:border-gray-700"
              onClick= {(e)=> handleSendReminder(e, item.transactionId)}
            >
              Send Reminder
            </Button>
          </div>
        ))}
    </div>
  );
}
