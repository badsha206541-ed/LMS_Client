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
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function AddBookDialog({ open, onOpenChange, onAddBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    publisher: "",
    publishYear: "",
    copies: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddBook({
      ...formData,
      id: Date.now(),
      status: "Available",
      copies: parseInt(formData.copies, 10),
    });

    setFormData({
      title: "",
      author: "",
      isbn: "",
      category: "",
      publisher: "",
      publishYear: "",
      copies: "",
      description: "",
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-gray-800 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Add New Book
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 py-4">
            {/* Title */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Title *
              </Label>
              <Input
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Author */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Author *
              </Label>
              <Input
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* ISBN */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">ISBN *</Label>
              <Input
                value={formData.isbn}
                onChange={(e) =>
                  setFormData({ ...formData, isbn: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Category *
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800">
                  <SelectItem value="Fiction">Fiction</SelectItem>
                  <SelectItem value="Non-Fiction">Non-Fiction</SelectItem>
                  <SelectItem value="Science">Science</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="History">History</SelectItem>
                  <SelectItem value="Biography">Biography</SelectItem>
                  <SelectItem value="Fantasy">Fantasy</SelectItem>
                  <SelectItem value="Romance">Romance</SelectItem>
                  <SelectItem value="Mystery">Mystery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Publisher */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Publisher
              </Label>
              <Input
                value={formData.publisher}
                onChange={(e) =>
                  setFormData({ ...formData, publisher: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>

            {/* Publish Year */}
            <div className="space-y-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Publish Year
              </Label>
              <Input
                type="number"
                value={formData.publishYear}
                onChange={(e) =>
                  setFormData({ ...formData, publishYear: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>

            {/* Copies */}
            <div className="space-y-2 col-span-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Number of Copies *
              </Label>
              <Input
                type="number"
                min="1"
                value={formData.copies}
                onChange={(e) =>
                  setFormData({ ...formData, copies: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2 col-span-2">
              <Label className="text-gray-700 dark:text-gray-300">
                Description
              </Label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                rows={3}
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
              Add Book
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
