import { FC, useCallback } from "react";
import { flowsActions } from "../../../store/flows/flows.actions";
import { useAppDispatch } from "../../../store";
import { BookCatalogue } from "../../../models/bookCatalogue.model";
import { BookCategoryEnum } from "../../../enums/server.enum";

type BookCardProps = {
  bookCatalogue: BookCatalogue;
  category: BookCategoryEnum;
};

export const BookCard: FC<BookCardProps> = ({ bookCatalogue, category }) => {
  const dispatch = useAppDispatch();

  const handleBookClick = useCallback(() => {
    if (bookCatalogue.comingSoon) return; // Do nothing if book is coming soon

    dispatch(flowsActions.startBookCreation());
    dispatch(flowsActions.setSelectedStory(bookCatalogue.id));
  }, [bookCatalogue.comingSoon, bookCatalogue.id]);

  return (
    <div
      className="group px-2 sm:px-4 cursor-pointer"
      onClick={handleBookClick}
    >
      <div className="relative overflow-hidden rounded-lg shadow-lg mb-3">
        <img
          src={bookCatalogue.image?.default || undefined}
          alt={bookCatalogue.title}
          className="w-full h-40 md:h-48 lg:h-60 object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        {bookCatalogue.comingSoon && (
          <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-md">
            Coming Soon
          </div>
        )}
        {bookCatalogue.isBestseller && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
            Bestseller
          </div>
        )}
        {!bookCatalogue.isBestseller && !bookCatalogue.comingSoon && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
            magic
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1 truncate">
          {bookCatalogue.title}
        </h3>
        <div className="flex">
          <span className="text-amber-400 font-semibold text-xs uppercase">
            TEACHES {category.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};
