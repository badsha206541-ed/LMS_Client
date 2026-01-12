import { Search, Filter } from "lucide-react";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export function SearchBar({
  value,
  onSearchChange,
  onOpenFilter,
  activeFilterCount = 0,
  placeholder = "Search books...",
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          value={value}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="pl-10 bg-white dark:bg-gray-800 w-full"
        />
      </div>

      {/* Filter */}
      <Button
        variant="outline"
        className="relative w-full sm:w-auto"
        onClick={onOpenFilter}
      >
        <Filter className="w-4 h-4 mr-2" />
        Filter
        {activeFilterCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </Button>
    </div>
  );
}
