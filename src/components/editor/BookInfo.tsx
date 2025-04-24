import React, { useState } from "react";
import { BookCover } from "./BookCover";
import { BookPreview } from "./BookPreview";
import { Eye, Save } from "lucide-react";
import { GeneratedPage } from "../../models/order.model";
import { PdfSender } from "./PdfSender";

interface BookInfoProps {
  displayImageUrl: string;
  bookTitle: string;
  childName: string;
  childImageUrl?: string;
  totalPages: number;
  childAge?: number | string;
  isPreviewMode: boolean;
  onPurchase: () => void;
  contentPages: GeneratedPage[];
  sessionId?: string | null;
  onSave?: () => void;
  isSaving?: boolean;
}

export const BookInfo: React.FC<BookInfoProps> = ({
  displayImageUrl,
  bookTitle,
  childName,
  childImageUrl,
  totalPages,
  childAge,
  isPreviewMode,
  onPurchase,
  contentPages,
  sessionId,
  onSave,
  isSaving = false,
}) => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 transition-all">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="md:w-1/3 max-w-[250px] relative">
          <BookCover
            imageUrl={displayImageUrl}
            title={bookTitle}
            childName={childName}
          />

          {childImageUrl && (
            <div className="absolute -bottom-3 -right-3 md:-right-5 z-10">
              <div className="relative group">
                <div className="h-16 w-16 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-lg">
                  <img
                    src={childImageUrl}
                    alt="Original uploaded photo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="absolute -bottom-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center cursor-pointer group-hover:bg-primary-600"
                  onClick={() => window.open(childImageUrl, "_blank")}
                  title="View original photo"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
                      clipRule="evenodd"
                    />
                    <path
                      fillRule="evenodd"
                      d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="md:w-2/3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {bookTitle}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            A personalized adventure featuring {childName}
          </p>

          <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
            <span className="font-medium">{totalPages} pages</span>
            <span className="mx-2">•</span>
            <span>Age: {childAge || "Unknown"}</span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 mt-4">
            {/* Save button (available when not in preview mode and onSave is provided) */}
            {!isPreviewMode && onSave && (
              <button
                onClick={onSave}
                disabled={isSaving}
                className="flex items-center gap-2 bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-800/50 text-green-700 dark:text-green-300 px-4 py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <div className="h-4 w-4 border-2 border-green-700 dark:border-green-300 border-t-transparent rounded-full animate-spin mr-2"></div>
                ) : (
                  <Save size={18} />
                )}
                <span>{isSaving ? "Saving..." : "Save Changes"}</span>
              </button>
            )}

            {/* Preview button (available when not in preview mode) */}
            {!isPreviewMode && (
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-800/50 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-md transition-colors"
              >
                <Eye size={18} />
                <span>Preview Book</span>
              </button>
            )}

            {/* PDF Sender button (available when not in preview mode and sessionId exists) */}
            {!isPreviewMode && sessionId && <PdfSender sessionId={sessionId} />}
          </div>

          {/* Purchase banner (only for preview mode) */}
          {isPreviewMode && (
            <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md p-3">
              <div className="flex items-center">
                <span className="text-amber-600 dark:text-amber-400 font-medium text-sm">
                  Enjoying the story? Support us by purchasing the full version!
                </span>
                <button
                  onClick={onPurchase}
                  className="ml-auto bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 text-sm rounded-md transition-colors"
                >
                  Purchase
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Book Preview Modal */}
      {showPreview && (
        <BookPreview
          contentPages={contentPages}
          coverImageUrl={displayImageUrl}
          bookTitle={bookTitle}
          childName={childName}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
};
