import { Search, User } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import {Label} from "../ui/Label";
import {Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,} from "../ui/select";
import { Avatar, AvatarFallback } from "../ui/Avatar";
import { useGetAllmemberQuery,  useSearchMembersQuery,
  useFilterMembersQuery, } from "../../redux/features/users/usersApi";
import { useState } from "react";
import { MemberDetailsDialog } from "../../pages/MemberDetailsDialog";
import { MemberPageSkeletonDesktop, MemberPageSkeletonMobile } from "../common/skeleton/MemberPageSkeleton";
import { useEffect } from "react";
import { useAppDispatch } from "../../redux/hooks";
import { showLoader, hideLoader } from "../../redux/features/alert/loaderSlice";
export function MembersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
const isSearching = searchQuery.trim().length > 0;
const isFiltering = filterStatus !== "all";

const filterBoolean =
  filterStatus === "Active"
    ? true
    : filterStatus === "Inactive"
    ? false
    : undefined;

const dispatch = useAppDispatch();

const {
  data: allMembersData,
  isLoading: isLoadingAll,
  isFetching: isFetchingAll
} = useGetAllmemberQuery(undefined, {
  skip: isSearching || isFiltering,
});

const {
  data: searchData,
  isLoading: isSearchingLoading,
  isFetching: isSearchfetching
} = useSearchMembersQuery(searchQuery, {
  skip: !isSearching,
});



const {
  data: filterData,
  isLoading: isFilteringLoading,
  isFetching: isFilterfetching
} = useFilterMembersQuery(filterBoolean, {
  skip: !isFiltering || isSearching,
});

  let members = [];

if (isSearching) {
  members = searchData?.data || [];
} else if (isFiltering) {
  members = filterData?.data || [];
} else {
  members = allMembersData?.data || [];
}
const isLoadingMembers =
  isFetchingAll || isLoadingAll || isFilterfetching || isSearchfetching;

  useEffect(() => {
      if (isLoadingMembers) {
        dispatch(showLoader());
      } else {
        dispatch(hideLoader());
      }
    }, [isLoadingMembers, dispatch]);

    const handleViewDetails = (member) => {
      setSelectedMember(member);
      setShowDetailsDialog(true);
    };
  
  return (
   <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <div className="flex-1">
            <h1 className="text-gray-900 dark:text-white mb-1">Members</h1>
            <p className="text-gray-500 dark:text-gray-400">Manage library members</p>
          </div>
           <Badge className="bg-blue-600 text-white">
           <User size={104}/> {members.length} Members
          </Badge>
        </div>
  
        {/* Filters Section */}
        <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    
    <div className="md:col-span-2">
      <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
        Search
      </Label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search by name, email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
        />
      </div>
    </div>
    <div className="md:col-span-1">
      <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
        Status
      </Label>
      <Select value={filterStatus} onValueChange={setFilterStatus}>
        <SelectTrigger className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="Active">Active</SelectItem>
          <SelectItem value="Inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </div>

  </div>
</div>

  
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
          
          {/* Desktop View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Member Name</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Member Email</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Books</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Status</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {isLoadingMembers && <MemberPageSkeletonDesktop/>}
                {members.map((member) => (
                  <tr key={member.memberId} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                            {member?.memberName?.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-gray-900 dark:text-white">{member?.memberName}</p>
                          <p className="text-gray-500 dark:text-gray-400">{member?.memberId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-900 dark:text-white">{member?.memberEmail}</p>
                        <p className="text-gray-500 dark:text-gray-400">{member?.phone}</p>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="text-center">
                        <p className="text-gray-900 dark:text-white">{member.borrowedCount}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          member.status === 'Active'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : member.status === 'Inactive'
                            ? 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                        }
                      >
                        {member.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-200 dark:border-gray-700"
                        onClick={() => handleViewDetails(member)}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
  
          {/* Mobile View */}
          <div className="md:hidden p-4 space-y-4">
            {isLoadingMembers  &&  <MemberPageSkeletonMobile/>}
            {members.map((member) => (
              <div
                key={member.memberId}
                className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      {member.memberName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-white">{member.memberName}</p>
                    <p className="text-gray-500 dark:text-gray-400">{member.memberId}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Badge
                      className={
                        member.status === 'Active'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : member.status === 'Inactive'
                          ? 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }
                    >
                      {member.status}
                    </Badge>
                   
                  </div>
                </div>
                <div className="space-y-2 mb-3">
                  <p className="text-gray-600 dark:text-gray-400">{member.memberEmail}</p>
                  <p className="text-gray-600 dark:text-gray-400">{member?.phone}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Books Borrowed:</span>
                    <span className="text-gray-900 dark:text-white">
                      {member.borrowedCount}
                    </span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full border-gray-200 dark:border-gray-700"
                  onClick={() => handleViewDetails(member)}
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </div>
  
        {!isLoadingMembers && members.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-12 border border-gray-200 dark:border-gray-700 transition-colors text-center mt-6">
            <p className="text-gray-500 dark:text-gray-400">No members found matching your criteria</p>
          </div>
        )}
  
        <MemberDetailsDialog
          open={showDetailsDialog}
          onOpenChange={setShowDetailsDialog}
          member={selectedMember}
        />
      </div>
  );
}
