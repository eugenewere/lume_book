import React, { useState } from "react";
import { GeneratedPage } from "../../models/order.model";
import { ChevronLeft, ChevronRight, Printer, X } from "lucide-react";

interface BookPreviewProps {
  contentPages: GeneratedPage[];
  coverImageUrl: string;
  bookTitle: string;
  childName: string;
  onClose: () => void;
  onPrint?: () => void;
}

export const BookPreview: React.FC<BookPreviewProps> = ({
  contentPages,
  coverImageUrl,
  bookTitle,
  childName,
  onClose,
  onPrint,
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = contentPages.length + 1; // +1 for cover page

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Function to render the cover page (page 0)
  const renderCoverPage = () => (
    <div className="relative h-full w-full bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-lg shadow-inner overflow-hidden">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-[70%] aspect-[3/4] rounded-lg overflow-hidden shadow-xl mb-8">
          <img
            src={coverImageUrl}
            alt={`${bookTitle} Cover`}
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-3xl font-bold text-center text-blue-900 dark:text-blue-100 mb-4">
          {bookTitle}
        </h1>
        <p className="text-xl text-center text-blue-700 dark:text-blue-300">
          A magical adventure with {childName}
        </p>
      </div>
    </div>
  );

  // Function to render content pages
  const renderContentPage = (page: GeneratedPage) => (
    <div className="h-full w-full bg-white dark:bg-gray-800 rounded-lg shadow-inner overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Page header */}
        <div className="bg-blue-50 dark:bg-gray-700 p-2 flex items-center">
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
            Page {page.pageNumber}
          </span>
        </div>

        {/* Page content */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Page image */}
          {page.imageUrl && (
            <div className="w-full md:w-1/2 p-4">
              <div className="h-full rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <img
                  src={page.imageUrl}
                  alt={`Page ${page.pageNumber} illustration`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          )}

          {/* Page text */}
          <div
            className={`p-6 ${
              page.imageUrl ? "md:w-1/2" : "w-full"
            } overflow-y-auto`}
          >
            <div className="space-y-4">
              {page.text &&
                page.text.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 md:p-8">
      <div className="bg-blue-100 dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col">
        {/* Header controls */}
        <div className="bg-white dark:bg-gray-900 p-3 flex items-center justify-between border-b border-blue-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            {onPrint && (
              <button
                onClick={onPrint}
                className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
              >
                <Printer size={16} />
                <span>Print</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close preview"
          >
            <X size={20} />
          </button>
        </div>

        {/* Book content */}
        <div className="flex-1 flex flex-col overflow-hidden p-4 md:p-8">
          {/* Book page */}
          <div className="flex-1 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {currentPage === 0
              ? renderCoverPage()
              : renderContentPage(contentPages[currentPage - 1])}
          </div>

          {/* Navigation controls */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                className="p-2 rounded-full bg-white dark:bg-gray-900 shadow-md text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages - 1}
                className="p-2 rounded-full bg-white dark:bg-gray-900 shadow-md text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Page {currentPage + 1} of {totalPages}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
