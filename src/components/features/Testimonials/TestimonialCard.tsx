import { TestimonialProps } from "./types";
import { Avatar } from "./Avatar";
import { Card, CardBody, Paragraph } from "../../ui";
import { cn } from "../../../utils/cn";

interface TestimonialCardProps {
  testimonial: TestimonialProps;
  isCenter?: boolean;
  index?: number;
}

export const TestimonialCard = ({
  testimonial,
  isCenter = false,
  index,
}: TestimonialCardProps) => {
  // Render stars for rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={cn(
          "text-sm",
          i < rating ? "text-yellow-400" : "text-gray-500"
        )}
      >
        ★
      </span>
    ));
  };

  return (
    <Card
      variant="filled"
      className={cn(
        "bg-gray-800/40 backdrop-blur-sm border-gray-700/50 h-full transition-all duration-300",
        isCenter && "scale-105 ring-2 ring-primary-500/20"
      )}
    >
      <CardBody className="p-6 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <span className="text-4xl text-gray-600 font-serif">"</span>
          <span className="text-sm text-gray-400">{testimonial.time}</span>
        </div>

        <Paragraph size="md" variant="muted" className="mb-6 flex-grow">
          {testimonial.content}
        </Paragraph>

        {/* Rating stars */}
        <div className="flex items-center mb-4">
          {renderStars(testimonial.rating)}
        </div>

        <div className="flex items-center mt-auto">
          <Avatar name={testimonial.author} imageUrl={testimonial.avatar} />
          <div className="ml-3">
            <Paragraph
              size="md"
              weight="bold"
              variant="default"
              className="truncate"
            >
              {testimonial.author}
            </Paragraph>
            <Paragraph size="sm" variant="muted">
              {testimonial.role}
            </Paragraph>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
