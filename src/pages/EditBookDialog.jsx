import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function EditBookDialog({ open, onOpenChange, book, onEditBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    publisher: "",
    publishYear: "",
    copies: "",
    availableCopies: "",
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || "",
        author: book.author || "",
        isbn: book.isbn || "",
        category: book.genre || "",
        publisher: book.publisher || "",
        publishYear: book.publishedYear || "",
        copies: book.totalCopies ? book.totalCopies.toString() : "",
        availableCopies: book.availableCopies
          ? book.availableCopies.toString()
          : "",
      });
    }
  }, [book]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      author: formData.author,
      isbn: formData.isbn,
      genre: formData.category, // ✅ FIX
      publisher: formData.publisher,
      publishedYear: Number(formData.publishYear),
      totalCopies: Number(formData.copies),
      availableCopies: Number(formData.availableCopies), // or keep existing if needed
      active: true,

      // backend requires these keys
      imageName: null,
      imageType: null,
      imageBase64: null,
    };

    onEditBook(book.id, payload);
    onOpenChange(false);
  };



  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-gray-800 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Edit Book
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="author">Author *</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="isbn">ISBN *</Label>
              <Input
                id="isbn"
                value={formData.isbn}
                onChange={(e) =>
                  setFormData({ ...formData, isbn: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FICTION">Fiction</SelectItem>
                  <SelectItem value="NON_FICTION">Non-Fiction</SelectItem>
                  <SelectItem value="MYSTERY">Mystery</SelectItem>
                  <SelectItem value="THRILLER">Thriller</SelectItem>
                  <SelectItem value="ROMANCE">Romance</SelectItem>
                  <SelectItem value="FANTASY">Fantasy</SelectItem>
                  <SelectItem value="SCIENCE_FICTION">
                    Science_Fiction
                  </SelectItem>
                  <SelectItem value="HISTORY">History</SelectItem>
                  <SelectItem value="BIOGRAPHY">Biography</SelectItem>
                  <SelectItem value="SELF_HELP">Self help</SelectItem>
                  <SelectItem value="CHILDREN">Children</SelectItem>
                  <SelectItem value="EDUCATION">Education</SelectItem>
                  <SelectItem value="COMEDY">Comedy</SelectItem>
                  <SelectItem value="POETRY">Poetry</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="publisher">Publisher</Label>
              <Input
                id="publisher"
                value={formData.publisher}
                onChange={(e) =>
                  setFormData({ ...formData, publisher: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="publishYear">Publish Year</Label>
              <Input
                id="publishYear"
                type="number"
                value={formData.publishYear}
                onChange={(e) =>
                  setFormData({ ...formData, publishYear: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="copies">Total Number of Copies *</Label>
              <Input
                id="copies"
                type="number"
                min="1"
                value={formData.copies}
                onChange={(e) =>
                  setFormData({ ...formData, copies: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
             <Label htmlFor="availableCopies">Number of Available Copies *</Label>
              <Input
                id="availableCopies"
                type="number"
                min="1"
                disabled
                value={formData.availableCopies}
                onChange={(e) =>
                  setFormData({ ...formData, availableCopies: e.target.value })
                }
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
