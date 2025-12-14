import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function AddUserDialog({ open, onOpenChange, onAddUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    address: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddUser({
      ...formData,
      id: Date.now(),
      memberSince: new Date().toISOString().split("T")[0],
      borrowed: 0,
      status: "Active",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      address: "",
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Add New User
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 py-4">
            {/* Full Name */}
            <div className="space-y-2 col-span-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Full Name *
              </Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Email *
              </Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Phone Number *
              </Label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Role */}
            <div className="space-y-2 col-span-2">
              <Label className="text-gray-700 dark:text-gray-300">Role *</Label>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800">
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="librarian">Librarian</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Address */}
            <div className="space-y-2 col-span-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Address
              </Label>
              <Input
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-gray-200 dark:border-gray-700"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Add User
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
