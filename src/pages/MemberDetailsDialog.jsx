import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Badge } from '../components/ui/Badge';
import { Avatar, AvatarFallback } from '../components/ui/Avatar';
import { Mail, Phone, Calendar, BookOpen, User, MapPin, Clock } from 'lucide-react';
import { Separator } from '../components/ui/separator';
import { useGetmemberInfoQuery } from '../redux/features/users/usersApi';

export function MemberDetailsDialog({ open, onOpenChange, member }) {
  if (!member) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">Member Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Member Profile */}
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-2xl">
                {member.memberName.split(' ').map((n) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-gray-900 dark:text-white mb-1">{member.memberName}</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-3">Member ID: {member.memberId}</p>
              <div className="flex items-center gap-2">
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
          </div>

          <Separator className="bg-gray-200 dark:bg-gray-700" />

          {/* Contact Information */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4" />
              Contact Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <Mail className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white">{member.memberEmail}</p>
                </div>
              </div>
<div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400 mb-1">Join Date</p>
                <p className="text-gray-900 dark:text-white">{member.joiningDate}</p>
              </div>
            </div>
          </div>
          <Separator className="bg-gray-200 dark:bg-gray-700" />

          {/* Borrowing Statistics */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Borrowing Statistics
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                <p className="text-blue-700 dark:text-blue-400 mb-1">Currently Borrowed</p>
                <p className="text-blue-900 dark:text-blue-300">{member.borrowedCount}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                <p className="text-green-700 dark:text-green-400 mb-1">Books Read</p>
                <p className="text-green-900 dark:text-green-300">{member.totalBorrowed}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                <p className="text-purple-700 dark:text-purple-400 mb-1">Overdue</p>
                <p className="text-purple-900 dark:text-purple-300">{member.overdue}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
