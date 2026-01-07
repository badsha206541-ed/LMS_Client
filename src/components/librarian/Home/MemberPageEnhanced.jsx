import { useState } from 'react';
import { Search, Filter, MoreVertical, Menu, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { MemberDetailsDialog } from './MemberDetailsDialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';

const members = [
  {
    id: 1,
    memberId: 'M001',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 234-567-8900',
    address: '123 Main St, New York, NY 10001',
    dateOfBirth: '1985-05-15',
    borrowed: 3,
    totalBorrowed: 45,
    overdue: 0,
    status: 'Active',
    membershipType: 'Premium',
    joinDate: '2020-01-15',
    expiryDate: '2027-01-15',
    totalFines: 0,
    currentBooks: [
      { title: 'Clean Code', author: 'Robert C. Martin', dueDate: '2026-01-15', isOverdue: false },
      { title: 'The Pragmatic Programmer', author: 'David Thomas', dueDate: '2026-01-12', isOverdue: false },
      { title: 'Design Patterns', author: 'Gang of Four', dueDate: '2026-01-10', isOverdue: false },
    ],
  },
  {
    id: 2,
    memberId: 'M002',
    name: 'Emma Johnson',
    email: 'emma.j@email.com',
    phone: '+1 234-567-8901',
    address: '456 Oak Ave, Boston, MA 02101',
    dateOfBirth: '1992-08-22',
    borrowed: 1,
    totalBorrowed: 28,
    overdue: 1,
    status: 'Active',
    membershipType: 'Standard',
    joinDate: '2021-03-20',
    expiryDate: '2026-03-20',
    totalFines: 5.50,
    currentBooks: [
      { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', dueDate: '2026-01-05', isOverdue: true },
    ],
  },
  {
    id: 3,
    memberId: 'M003',
    name: 'Michael Brown',
    email: 'mbrown@email.com',
    phone: '+1 234-567-8902',
    address: '789 Pine Rd, Chicago, IL 60601',
    dateOfBirth: '1988-11-30',
    borrowed: 2,
    totalBorrowed: 62,
    overdue: 0,
    status: 'Active',
    membershipType: 'Premium',
    joinDate: '2019-07-10',
    expiryDate: '2027-07-10',
    totalFines: 0,
    currentBooks: [
      { title: 'Refactoring', author: 'Martin Fowler', dueDate: '2026-01-18', isOverdue: false },
      { title: 'Code Complete', author: 'Steve McConnell', dueDate: '2026-01-20', isOverdue: false },
    ],
  },
  {
    id: 4,
    memberId: 'M004',
    name: 'Sarah Davis',
    email: 'sarah.d@email.com',
    phone: '+1 234-567-8903',
    address: '321 Elm St, Seattle, WA 98101',
    dateOfBirth: '1995-03-12',
    borrowed: 0,
    totalBorrowed: 15,
    overdue: 0,
    status: 'Inactive',
    membershipType: 'Standard',
    joinDate: '2022-05-15',
    expiryDate: '2025-05-15',
    totalFines: 0,
    currentBooks: [],
  },
  {
    id: 5,
    memberId: 'M005',
    name: 'David Wilson',
    email: 'dwilson@email.com',
    phone: '+1 234-567-8904',
    address: '654 Maple Dr, Austin, TX 78701',
    dateOfBirth: '1990-07-18',
    borrowed: 4,
    totalBorrowed: 38,
    overdue: 2,
    status: 'Active',
    membershipType: 'Premium',
    joinDate: '2020-09-01',
    expiryDate: '2027-09-01',
    totalFines: 12.00,
    currentBooks: [
      { title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', dueDate: '2026-01-08', isOverdue: false },
      { title: 'Domain-Driven Design', author: 'Eric Evans', dueDate: '2026-01-02', isOverdue: true },
      { title: 'Head First Design Patterns', author: 'Eric Freeman', dueDate: '2026-01-01', isOverdue: true },
      { title: 'Continuous Delivery', author: 'Jez Humble', dueDate: '2026-01-14', isOverdue: false },
    ],
  },
];

export function MembersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterMembershipType, setFilterMembershipType] = useState('all');
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.memberId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || member.status === filterStatus;
    const matchesMembershipType = filterMembershipType === 'all' || member.membershipType === filterMembershipType;

    return matchesSearch && matchesStatus && matchesMembershipType;
  });

  const handleViewDetails = (member: any) => {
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
          {allMembers.length} Members
        </Badge>
      </div>

      {/* Filters Section */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name, email, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              />
            </div>
          </div>
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Status</Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                <SelectValue />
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
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Member</th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Books</th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Status</th>
                <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {allMembers.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900 dark:text-white">{member.name}</p>
                        <p className="text-gray-500 dark:text-gray-400">{member.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-gray-900 dark:text-white">{member.email}</p>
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
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-gray-900 dark:text-white">{member.name}</p>
                  <p className="text-gray-500 dark:text-gray-400">{member.id}</p>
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
                <p className="text-gray-600 dark:text-gray-400">{member.email}</p>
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

      {allMembers.length === 0 && (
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