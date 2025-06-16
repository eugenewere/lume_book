import { FC, useCallback } from "react";
import { Card, Badge, H3 } from "../../ui";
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
    if (bookCatalogue.comingSoon) return;

    dispatch(flowsActions.startBookCreation());
    dispatch(flowsActions.setSelectedStory(bookCatalogue.id));
  }, [bookCatalogue.comingSoon, bookCatalogue.id, dispatch]);

  return (
    <div className="group px-1 sm:px-4">
      <Card
        variant="elevated"
        isPressable={!bookCatalogue.comingSoon}
        isHoverable
        padding="none"
        onClick={handleBookClick}
        className="cursor-pointer overflow-visible"
      >
        <div className="relative overflow-hidden rounded-t-lg mb-3">
          <img
            src={bookCatalogue.image?.default || undefined}
            alt={bookCatalogue.title}
            className="w-full h-40 md:h-48 lg:h-60 object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
          {bookCatalogue.comingSoon && (
            <div className="absolute top-2 left-2">
              <Badge variant="solid" colorScheme="warning" size="sm">
                Coming Soon
              </Badge>
            </div>
          )}
          {bookCatalogue.isBestseller && (
            <div className="absolute top-2 right-2">
              <Badge variant="solid" colorScheme="danger" size="sm">
                Bestseller
              </Badge>
            </div>
          )}
          {!bookCatalogue.isBestseller && !bookCatalogue.comingSoon && (
            <div className="absolute top-2 right-2">
              <Badge variant="solid" colorScheme="danger" size="sm">
                magic
              </Badge>
            </div>
          )}
        </div>
        <div className="px-3 pb-3">
          <H3
            size="sm"
            weight="bold"
            variant="default"
            className="mb-1 truncate"
          >
            {bookCatalogue.title}
          </H3>
          <div className="flex">
            <span className="text-amber-400 font-semibold text-[10px] uppercase">
              TEACHES {category.toUpperCase()}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};
