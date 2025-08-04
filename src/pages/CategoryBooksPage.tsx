import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { appConfigSelectors } from "../store/appConfig/appConfig.selectors";
import { BookCatalogue } from "../models/bookCatalogue.model";
import { BookCard } from "../components/features/BookCatalog/BookCard";
import { H1, H2, Text, Spinner } from "../components/ui";

export const CategoryBooksPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const bookCatalogue = useSelector(appConfigSelectors.bookCatalogue);

  const [filteredBooks, setFilteredBooks] = useState<BookCatalogue[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (category && bookCatalogue.length > 0) {
      const filtered = bookCatalogue.filter((book) =>
        book.category.some((c) => c.toLowerCase() === category.toLowerCase())
      );
      setFilteredBooks(filtered);
      setIsLoading(false);
    } else if (bookCatalogue.length > 0) {
      setIsLoading(false);
    }
  }, [category, bookCatalogue]);

  const formatCategoryName = (categoryName: string) => {
    return categoryName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" className="mb-4" />
          <Text>Loading books...</Text>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-slate-900 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <H1 className="mb-4">Category Not Found</H1>
            <Text className="text-slate-400">
              Please select a valid category to view books.
            </Text>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-slate-900 text-white p-8 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <H1 className="text-2xl sm:text-4xl font-bold mb-2">
            {formatCategoryName(category)} Books
          </H1>
          <Text className="text-slate-400 text-lg">
            Discover magical stories that teach{" "}
            {formatCategoryName(category).toLowerCase()}
          </Text>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                bookCatalogue={book}
                category={category}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <div className="max-w-md">
              <H2 className="text-2xl font-bold mb-4 text-center">No Books Found</H2>
              <Text className="text-slate-400 mb-6">
                We couldn't find any books in the "
                {formatCategoryName(category)}" category. Check back soon as
                we're always adding new magical stories!
              </Text>
              <div className="bg-slate-800/50 rounded-lg p-6">
                <Text className="text-sm text-slate-300">
                  💡 Tip: Try exploring other categories or check out our
                  featured books on the homepage.
                </Text>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
