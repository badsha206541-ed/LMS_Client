import { useState } from "react";
import { Search, BookOpen, User, Calendar } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Label } from "../ui/Label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/Tabs";

export function IssueReturnPage() {
  const [issueBookId, setIssueBookId] = useState("");
  const [issueMemberId, setIssueMemberId] = useState("");
  const [returnBookId, setReturnBookId] = useState("");

  const handleIssueBook = (e) => {
    e.preventDefault();
    alert(`Book ${issueBookId} issued to member ${issueMemberId}`);
  };

  const handleReturnBook = (e) => {
    e.preventDefault();
    alert(`Book ${returnBookId} returned`);
  };

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">
          Issue & Return Books
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage book circulation
        </p>
      </div>

      <div className="max-w-3xl">
        <Tabs defaultValue="issue" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="issue">Issue Book</TabsTrigger>
            <TabsTrigger value="return">Return Book</TabsTrigger>
          </TabsList>

          <TabsContent value="issue">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <form onSubmit={handleIssueBook} className="space-y-6">
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4" />
                    Member ID or Name
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search member by ID or name..."
                      value={issueMemberId}
                      onChange={(e) => setIssueMemberId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4" />
                    Book ID or ISBN
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search book by ID or ISBN..."
                      value={issueBookId}
                      onChange={(e) => setIssueBookId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4" />
                    Due Date
                  </Label>
                  <Input type="date" required />
                </div>

                <Button type="submit" className="w-full">
                  Issue Book
                </Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="return">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border">
              <form onSubmit={handleReturnBook} className="space-y-6">
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4" />
                    Book ID or ISBN
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Scan or enter book ID/ISBN..."
                      value={returnBookId}
                      onChange={(e) => setReturnBookId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Process Return
                </Button>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
