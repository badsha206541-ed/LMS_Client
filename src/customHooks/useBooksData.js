import { useSearchBooksQuery, useFilterBooksByGenreQuery, useGetAllBooksQuery, useGetAllBooksMemberQuery } from "../redux/features/books/booksApi";
export function useBooksData({
  role,
  userId,
  searchQuery,
  filters,
}) {
  const normalizedSearch = searchQuery.trim();
  const hasSearch = normalizedSearch.length > 0;
  const hasGenre = filters.genres.length > 0;

  const searchQueryHook =
    useSearchBooksQuery;

  const genreQueryHook =
    useFilterBooksByGenreQuery;

  const allBooksHook =
    role === "member"
      ? useGetAllBooksMemberQuery
      : useGetAllBooksQuery;

  const searchResult = searchQueryHook(normalizedSearch, {
    skip: !hasSearch,
  });

  const genreResult = genreQueryHook(filters.genres.join(","), {
    skip: hasSearch || !hasGenre,
  });

  const allBooksResult = allBooksHook(
    role === "member" ? id : userId,
    {
      skip: hasSearch || hasGenre || (role === "member" && !userId),
    }
  );

  let books = [];

  if (hasSearch) books = searchResult.data ?? [];
  else if (hasGenre) books = genreResult.data ?? [];
  else books = allBooksResult.data ?? [];

  return {
    books,
    isLoading:
      searchResult.isFetching ||
      genreResult.isFetching ||
      allBooksResult.isFetching,
  };
}
