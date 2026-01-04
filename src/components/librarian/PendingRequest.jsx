import { useState } from "react";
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
import { toast } from "sonner";
import { useBorrowedBooksQuery } from "../../redux/features/books/booksApi";

const mockRequests = [
  {
    id: "REQ001",
    requestType: "issue",
    memberName: "Alice Johnson",
    memberId: "M001",
    bookTitle: "Clean Code",
    bookId: "B123",
    isbn: "978-0-13-235088-4",
    requestDate: "2026-01-02",
    status: "pending",
  },
  {
    id: "REQ002",
    requestType: "return",
    memberName: "Bob Smith",
    memberId: "M002",
    bookTitle: "The Pragmatic Programmer",
    bookId: "B456",
    isbn: "978-0-201-61622-4",
    requestDate: "2026-01-02",
    status: "pending",
    dueDate: "2026-01-05",
  },
  {
    id: "REQ003",
    requestType: "issue",
    memberName: "Carol White",
    memberId: "M003",
    bookTitle: "Design Patterns",
    bookId: "B789",
    isbn: "978-0-201-63361-0",
    requestDate: "2026-01-01",
    status: "pending",
  },
  {
    id: "REQ004",
    requestType: "return",
    memberName: "David Brown",
    memberId: "M004",
    bookTitle: "Introduction to Algorithms",
    bookId: "B321",
    isbn: "978-0-262-03384-8",
    requestDate: "2026-01-01",
    status: "pending",
    dueDate: "2026-01-03",
  },
  {
    id: "REQ005",
    requestType: "issue",
    memberName: "Emma Davis",
    memberId: "M005",
    bookTitle: "The Art of Computer Programming",
    bookId: "B654",
    isbn: "978-0-201-89683-1",
    requestDate: "2025-12-31",
    status: "pending",
  },
];

export function PendingRequests({ onMenuClick = () => {} }) {
  const {
    data: pendingRequest,
    isLoading: isLoadingPendingRequests,
    isError: isErrorPendingRequests,
  } = useBorrowedBooksQuery();

  const [requests, setRequests] = useState(pendingRequest || mockRequests);
  const [filterStatus, setFilterStatus] = useState("pending");
  const [filterType, setFilterType] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [message, setMessage] = useState("");
  const [showActionDialog, setShowActionDialog] = useState(false);

  const filteredRequests = requests.filter((req) => {
    const statusMatch = filterStatus === "all" || req.status === filterStatus;
    const typeMatch = filterType === "all" || req.requestType === filterType;
    return statusMatch && typeMatch;
  });

  const handleAction = (request, action) => {
    setSelectedRequest(request);
    setActionType(action);
    setMessage("");
    setShowActionDialog(true);
  };

  const confirmAction = () => {
    if (!selectedRequest || !actionType) return;

    const updatedRequests = requests.map((req) =>
      req.id === selectedRequest.id
        ? {
            ...req,
            status: actionType === "approve" ? "approved" : "rejected",
            message,
          }
        : req
    );

    setRequests(updatedRequests);

    toast.success(
      `Request ${
        actionType === "approve" ? "approved" : "rejected"
      } successfully`,
      {
        description: `${selectedRequest.bookTitle} for ${selectedRequest.memberName}`,
      }
    );

    setShowActionDialog(false);
    setSelectedRequest(null);
    setActionType(null);
    setMessage("");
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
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
                  Status
                </th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRequests.map((request) => (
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
                        {request.memberName}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400">
                        {request.memberId}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-gray-900 dark:text-white">
                        {request.bookTitle}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400">
                        {request.isbn}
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
                    <Badge
                      className={
                        request.status === "pending"
                          ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                          : request.status === "approved"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                      }
                    >
                      {request.status.charAt(0).toUpperCase() +
                        request.status.slice(1)}
                    </Badge>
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
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          onClick={() => handleAction(request, "reject")}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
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
                    {selectedRequest.memberName}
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
