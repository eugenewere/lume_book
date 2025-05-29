import React from "react";
import { Card } from "../../ui";

interface BookCoverProps {
  imageUrl: string;
  title: string;
  childName: string;
}

export const BookCover: React.FC<BookCoverProps> = ({
  imageUrl,
  title,
  childName,
}) => {
  return (
    <Card
      variant="elevated"
      isHoverable
      padding="none"
      className="relative group overflow-hidden"
    >
      <div className="aspect-[3/4] w-full bg-slate-100 overflow-hidden">
        <img
          src={imageUrl || ""}
          alt={`${title} - Book Cover`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Title overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col items-center justify-end p-4 text-center">
        <h1 className="text-xl md:text-2xl font-bold text-white mb-1 shadow-text">
          {title}
        </h1>
        <p className="text-sm md:text-base text-white/90 shadow-text font-medium">
          A magical adventure with {childName}
        </p>
      </div>
    </Card>
  );
};
