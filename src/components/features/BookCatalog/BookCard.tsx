import { FC, useCallback } from "react";
import { flowsActions } from "../../../store/flows/flows.actions";
import { useAppDispatch } from "../../../store";
import { BookCatalogue } from "../../../models/bookCatalogue.model";

export const BookCard: FC<BookCatalogue> = ({
  id,
  title,
  image,
  category,
  comingSoon,
  isBestseller,
  gender,
}) => {
  const dispatch = useAppDispatch();

  // Get the first category as the primary teaching value to display
  const primaryCategory =
    category && category.length > 0 ? category[0] : undefined;

  const handleBookClick = useCallback(() => {
    if (comingSoon) return; // Do nothing if book is coming soon

    dispatch(flowsActions.startBookCreation());
    dispatch(flowsActions.setSelectedStory({ id }));
  }, [comingSoon, id]);

  return (
    <div
      className="group px-2 sm:px-4 cursor-pointer"
      onClick={handleBookClick}
    >
      <div className="relative overflow-hidden rounded-lg shadow-lg mb-3">
        <img
          src={image?.default || undefined}
          alt={title}
          className="w-full h-40 md:h-48 lg:h-60 object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        {comingSoon && (
          <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-md">
            Coming Soon
          </div>
        )}
        {isBestseller && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
            Bestseller
          </div>
        )}
        {!isBestseller && !comingSoon && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
            magic
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1 truncate">
          {title}
        </h3>
        <div className="flex">
          <span className="text-amber-400 font-semibold text-xs uppercase">
            {primaryCategory ? `TEACHES ${primaryCategory}` : ""}
          </span>
        </div>
      </div>
    </div>
  );
};
