function BooksTableSkeleton({ rows = 5, cols = 7 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="animate-pulse">
          {Array.from({ length: cols }).map((__, j) => (
            <td key={j} className="px-6 py-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export default BooksTableSkeleton;
