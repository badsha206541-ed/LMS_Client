import { useEffect, useState } from "react";
import {
  Menu,
  BookOpen,
  User,
  Calendar,
  CheckCircle,
  XCircle,
  MessageSquare,
  Filter,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  useGetAllPendingRequestsQuery,
  useApproveBorrowBookMutation,
  useApproveReturnBookMutation,
  useRejectBorrowBookRequestMutation,
  useRejectReturnBookMutation,
} from "../../redux/features/books/booksApi";
import toast from "react-hot-toast";
import { PendingRequestsSkeleton } from "../common/skeleton/PendingRequestSkeleton";
import { PendingRequestsMobileSkeleton } from "../common/skeleton/PendingRequestMobileSkeleton";

export function PendingRequests({ onMenuClick = () => {} }) {
  const {
    data: pendingRequest,
    isLoading: isLoadingPendingRequests,
    isError: isErrorPendingRequests,
  } = useGetAllPendingRequestsQuery();
  const usersPendingRequest = pendingRequest?.data;
  const [requests, setRequests] = useState(usersPendingRequest || []);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [message, setMessage] = useState("");
  const [showActionDialog, setShowActionDialog] = useState(false);

  const [approveBorrow, { isLoading: isBorrowApproving }] =
    useApproveBorrowBookMutation();
  const [approveReturn, { isLoading: isReturnApproving }] =
    useApproveReturnBookMutation();
  const [rejectBorrow, { isLoading: isBorrowRejecting }] =
    useRejectBorrowBookRequestMutation();
  const [rejectReturn, { isLoading: isReturnRejecting }] =
    useRejectReturnBookMutation();

  const filteredRequests = requests.filter((req) => {
    const statusMatch = filterStatus === "all" || req.status === filterStatus;
    const typeMatch = filterType === "all" || req.requestType === filterType;
    return statusMatch && typeMatch;
  });

  useEffect(() => {
    if (usersPendingRequest) {
      const normalized = usersPendingRequest.map((req) => ({
        ...req,
        status: "pending",
        requestType: req.type,
        requestDate: req.date ?? "—",
      }));

      setRequests(normalized);
    }
  }, [usersPendingRequest]);

  const handleAction = (request, action) => {
    setSelectedRequest(request);
    setActionType(action);
    setMessage("");
    setShowActionDialog(true);
  };

  const confirmAction = async () => {
    if (!selectedRequest || !actionType) return;

    if (actionType === "reject" && !message.trim()) {
      toast.error("Reason is required for rejection");
      return;
    }

    try {
      if (selectedRequest.requestType === "issue") {
        if (actionType === "approve") {
          await approveBorrow(selectedRequest.id).unwrap();
        } else {
          await rejectBorrow({
            transactionId: selectedRequest.id,
            reason: message,
          }).unwrap();
        }
      } else {
        if (actionType === "approve") {
          await approveReturn(selectedRequest.id).unwrap();
        } else {
          await rejectReturn({
            transactionId: selectedRequest.id,
            reason: message,
          }).unwrap();
        }
      }

      setRequests((prev) =>
        prev.map((req) =>
          req.id === selectedRequest.id
            ? {
                ...req,
                status: actionType === "approve" ? "approved" : "rejected",
                message,
              }
            : req
        )
      );

      toast.success(
        `${actionType.charAt(0).toUpperCase()}${actionType.slice(
          1
        )} request successful`
      );

      setShowActionDialog(false);
      setSelectedRequest(null);
      setActionType(null);
      setMessage("");
    } catch (err) {
      toast.error(
        `${actionType.charAt(0).toUpperCase()}${actionType.slice(
          1
        )} request failed`
      );
    }
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center gap-3 mb-6 md:mb-8">
        <div className="flex-1">
          <h1 className="text-gray-900 dark:text-white mb-1">Book Requests</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage member requests for issuing and returning books
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <span className="text-gray-900 dark:text-white">Filters</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
              Status
            </Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {/* <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem> */}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
              Request Type
            </Label>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="issue">Issue Requests</SelectItem>
                <SelectItem value="return">Return Requests</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      {console.log(filteredRequests.length + "ength")}
      <div className="md:hidden space-y-4">
        {isLoadingPendingRequests ? (
          <PendingRequestsMobileSkeleton />
        ) : filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-gray-900 dark:text-white font-semibold">
                  Req-ID : {request.id}
                </span>
                <Badge
                  className={
                    request.requestType === "issue"
                      ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                      : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                  }
                >
                  {request.requestType === "issue" ? "Issue" : "Return"}
                </Badge>
              </div>

              <div className="text-gray-900 dark:text-white">
                {request.userName}
              </div>

              <div className="text-gray-900 dark:text-white">
                {request.bookTitle}
              </div>

              <div className="text-gray-500 dark:text-gray-400">
                {request.requestDate}
                {request.dueDate && <div>Due: {request.dueDate}</div>}
              </div>

              <div className="flex gap-2">
                {request.status === "pending" ? (
                  <>
                    <Button
                      size="sm"
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleAction(request, "approve")}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      {(selectedRequest?.id === request.id &&
                        isBorrowApproving) ||
                      isReturnApproving
                        ? "Approving"
                        : "Approve"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-500 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-500/70 dark:text-red-400 dark:hover:bg-red-900/30 dark:hover:text-red-300"
                      onClick={() => handleAction(request, "reject")}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      {(selectedRequest?.id === request.id &&
                        isBorrowRejecting) ||
                      isReturnRejecting
                        ? "Rejecting"
                        : "Reject"}
                    </Button>
                  </>
                ) : (
                  <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                    {request.message ? (
                      <>
                        <MessageSquare className="w-4 h-4" />
                        <span className="truncate">{request.message}</span>
                      </>
                    ) : (
                      <span>No message</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500 dark:text-gray-400 text-center">
            No requests found
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Request ID
                </th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Member
                </th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Book
                </th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            {isLoadingPendingRequests && <PendingRequestsSkeleton />}
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {!isLoadingPendingRequests && filteredRequests.length !== 0&&
                filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4 text-gray-900 dark:text-white">
                      {request.id}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          request.requestType === "issue"
                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                            : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        }
                      >
                        {request.requestType === "issue" ? "Issue" : "Return"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-gray-900 dark:text-white">
                          {request.userName}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400">
                          {request.userId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-gray-900 dark:text-white">
                          {request.bookTitle}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400">
                          {request.bookISBN}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-600 dark:text-gray-400">
                        {request.requestDate}
                      </div>
                      {request.dueDate && (
                        <div className="text-gray-500 dark:text-gray-500">
                          Due: {request.dueDate}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {request.status === "pending" ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleAction(request, "approve")}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            {(selectedRequest?.id === request.id &&
                              isBorrowApproving) ||
                            isReturnApproving
                              ? "Approving"
                              : "Approve"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="
    border-red-500 text-red-600
    hover:bg-red-50 hover:text-red-700
    dark:border-red-500/70 dark:text-red-400
    dark:hover:bg-red-900/30 dark:hover:text-red-300
    transition-colors
  "
                            onClick={() => handleAction(request, "reject")}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            {(selectedRequest?.id === request.id &&
                              isBorrowRejecting) ||
                            isReturnRejecting
                              ? "Rejecting"
                              : "Reject"}
                          </Button>
                        </div>
                      ) : (
                        <div className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          {request.message ? (
                            <>
                              <MessageSquare className="w-4 h-4" />
                              <span className="truncate max-w-[150px]">
                                {request.message}
                              </span>
                            </>
                          ) : (
                            <span>No message</span>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {filteredRequests.length === 0 && <div className="text-gray-500 dark:text-gray-400 text-center m-2">
            No requests found
          </div>}
        </div>
      </div>

      {/* Mobile Card View */}
      {/* ... (the rest stays almost the same as desktop, just keep JSX without types) */}

      {/* Action Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white">
              {actionType === "approve" ? "Approve Request" : "Reject Request"}
            </DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Request ID:
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedRequest.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Type:
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedRequest.requestType === "issue"
                      ? "Issue Book"
                      : "Return Book"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Member:
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedRequest.userName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Book:
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedRequest.bookTitle}
                  </span>
                </div>
              </div>

              <div>
                <Label className="text-gray-900 dark:text-white mb-2 block">
                  Message{" "}
                  {actionType === "reject" ? "(required)" : "(optional)"}
                </Label>
                <Textarea
                  placeholder={
                    actionType === "approve"
                      ? "Add a note for the member (optional)..."
                      : "Please provide a reason for rejection..."
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 min-h-[100px]"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowActionDialog(false)}
              className="border-gray-200 dark:border-gray-700"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmAction}
              className={
                actionType === "approve"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              }
              disabled={actionType === "reject" && !message.trim()}
            >
              {actionType === "approve" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
