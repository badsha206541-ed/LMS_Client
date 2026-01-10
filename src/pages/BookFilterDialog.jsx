import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Button } from "../components/ui/Button";
import { Label } from "../components/ui/Label";
import { Checkbox } from "../components/ui/checkbox";

export function BookFilterDialog({
  open,
  onOpenChange,
  onApplyFilter,
  currentFilters,
}) {
  const [filters, setFilters] = useState({
    genres: [],
    statuses: [],
    ...currentFilters,
  });

  useEffect(() => {
    setFilters(currentFilters);
  }, [currentFilters]);

  const genres = [
    "FICTION",
    "NON_FICTION",
    "MYSTERY",
    "THRILLER",
    "ROMANCE",
    "FANTASY",
    "SCIENCE_FICTION",
    "BIOGRAPHY",
    "HISTORY",
    "SELF_HELP",
    "CHILDREN",
    "EDUCATION",
    "COMICS",
    "POETRY",
  ];

  const statuses = ["Available", "Borrowed"];

  const handleGenreToggle = (genre) => {
    setFilters((prev) => ({
      ...prev,
      genres: prev.genres?.includes(genre)
        ? prev.genres.filter((g) => g !== genre)
        : [...prev.genres, genre],
    }));
  };

  const handleStatusToggle = (status) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses?.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  };

  const handleApply = () => {
    console.log("filters" + filters.genres);
    onApplyFilter(filters);
    onOpenChange(false);
  };

  const handleReset = () => {
    const resetFilters = { genres: [], statuses: [] };
    setFilters(resetFilters);
    onApplyFilter(resetFilters);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-white dark:bg-gray-800 
    w-[95vw] max-w-md
    sm:rounded-xl
    max-h-[90vh]
    flex flex-col"
      >
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Filter Books
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-6 overflow-y-auto pr-1">
          {/* Genre */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-3 block">
              Genre
            </Label>
            <div
              className="
  grid grid-cols-1 sm:grid-cols-2 gap-3
  max-h-56 overflow-y-auto
"
            >
              {genres.map((genre) => (
                <div key={genre} className="flex items-center space-x-2">
                  <Checkbox
                    id={`genre-${genre}`}
                    checked={filters.genres?.includes(genre)}
                    onCheckedChange={() => handleGenreToggle(genre)}
                    className="border-cyan-100"
                  />
                  <label
                    htmlFor={`genre-${genre}`}
                    className="text-gray-900 dark:text-white cursor-pointer"
                  >
                    {genre}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300 mb-3 block">
              Status
            </Label>
            <div className="space-y-3 sm:space-y-2">
              {statuses.map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox
                    id={`status-${status}`}
                    checked={filters.statuses?.includes(status)}
                    onCheckedChange={() => handleStatusToggle(status)}
                    className="border-cyan-100"
                  />
                  <label
                    htmlFor={`status-${status}`}
                    className="text-gray-900 dark:text-white cursor-pointer"
                  >
                    {status}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="w-full sm:w-auto border-gray-200 dark:border-gray-700"
          >
            Reset
          </Button>

          <Button
            onClick={handleApply}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
          >
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
