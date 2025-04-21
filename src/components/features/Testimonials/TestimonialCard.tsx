import { TestimonialProps } from "./types";
import { Avatar } from "./Avatar";

interface TestimonialCardProps {
  testimonial: TestimonialProps;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <div className="bg-gray-800/40 rounded-xl backdrop-blur-sm border border-gray-700/50 p-6 h-full flex flex-col shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <span className="text-4xl text-gray-600 font-serif">"</span>
        <span className="text-sm text-gray-400">{testimonial.time}</span>
      </div>

      <p className="text-gray-300 mb-8 flex-grow">{testimonial.content}</p>

      <div className="flex items-center mt-auto">
        <Avatar name={testimonial.author} imageUrl={testimonial.avatar} />
        <div className="ml-3">
          <p className="font-bold text-white">{testimonial.author}</p>
          <p className="text-sm text-gray-400">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
};
