import { FC } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { BookCarousel } from "../BookCatalog/BookCarousel";
import { Gender as UIGender } from "../BookCatalog/types";
import { BookCatalogue } from "../../../models/bookCatalogue.model";
import { ArrowRight } from "../../ui/icons";
import { H2 } from "../../ui";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { BookCategoryEnum } from "../../../enums/server.enum";

const BookTopics: FC = () => {
  const bookTopics = useSelector(appConfigSelectors.bookTopics) || [];

  const filteredTopics = bookTopics.filter(
    (topic) => topic.books && topic.books.length > 0
  );

  if (filteredTopics.length === 0) {
    return null;
  }

  const convertToBookType = (book: BookCatalogue): BookCatalogue => {
    const mappedCategories: BookCategoryEnum[] = book.category.map(
      () => BookCategoryEnum.ADVENTURE
    );

    const mappedGenders: UIGender[] = book.gender.map((g) =>
      g === "boy" ? UIGender.BOY : UIGender.GIRL
    );

    return {
      id: book.id,
      title: book.title,
      image: {
        default: book.image.default,
      },
      description: book.description,
      comingSoon: book.comingSoon,
      isBestseller: book.isBestseller,
      category: mappedCategories,
      ageGroup: book.ageGroup,
      gender: mappedGenders,
    };
  };

  return (
    <section className="py-12 bg-gradient-to-b from-zinc-950 to-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTopics.map((topic) => (
          <div key={topic._id} className="mb-12">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <H2
                size="xl"
                weight="extrabold"
                variant="default"
                className="flex-1 min-w-0"
              >
                {topic.title}
              </H2>
              <Link
                to={`/books?category=${topic.category}`}
                className="text-primary-200 hover:text-primary-300 dark:hover:text-primary-100 font-medium flex items-center transition-colors flex-shrink-0 self-start sm:self-center"
              >
                Explore All
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            {/* Book Carousel */}
            <div className="relative w-full">
              <BookCarousel
                topic={topic}
                autoSlide={true}
                autoSlideInterval={5000}
                className="sm:h-[220px] md:h-[260px] lg:h-[320px]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export { BookTopics };
