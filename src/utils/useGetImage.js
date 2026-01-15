import { useGetBookImageQuery } from "../redux/features/books/booksApi";

function useGetImage(bookId) {
  const { data: BookImage, isLoading } = useGetBookImageQuery(bookId);
  return { BookImage, isLoading };
}

export default useGetImage;
