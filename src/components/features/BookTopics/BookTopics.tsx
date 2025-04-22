import { FC } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { BookCarousel } from "../BookCatalog/BookCarousel";
import { Gender as UIGender } from "../BookCatalog/types";
import { BookCatalogue } from "../../../models/bookCatalogue.model";
import { ArrowRight } from "../../ui/icons";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { BookCategoryEnum } from "../../../enums/server.enum";

const BookTopics: FC = () => {
  const bookTopics = useSelector(appConfigSelectors.bookTopics) || [];

  // Filter out topics with empty book arrays
  const filteredTopics = bookTopics.filter(
    (topic) => topic.books && topic.books.length > 0
  );

  if (filteredTopics.length === 0) {
    return null; // Don't render anything if no topics with books are available
  }

  // Helper function to convert BookCatalogue to BookType
  const convertToBookType = (book: BookCatalogue): BookCatalogue => {
    // Map UI category enum values to model category enum values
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
    <section className="py-12 bg-zinc-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTopics.map((topic) => (
          <div key={topic._id} className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {topic.title}
              </h2>
              <Link
                to={`/books?category=${topic.category}`}
                className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 font-medium flex items-center"
              >
                Explore All
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            {/* Book Carousel */}
            <div className="relative w-full">
              <BookCarousel
                books={topic.books.map(convertToBookType)}
                autoSlide={true}
                autoSlideInterval={5000}
                className="h-[180px] sm:h-[220px] md:h-[260px] lg:h-[320px]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export { BookTopics };
