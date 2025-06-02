import React from "react";
import { Heading, Text, Image } from "../../../ui";

// Import good and bad example images
import goodExample1 from "../../../../assets/images/examples/good/1.png";
import goodExample2 from "../../../../assets/images/examples/good/2.png";
import goodExample3 from "../../../../assets/images/examples/good/3.png";
import goodExample4 from "../../../../assets/images/examples/good/4.png";
import badExample1 from "../../../../assets/images/examples/bad/1.png";
import badExample2 from "../../../../assets/images/examples/bad/2.png";
import badExample3 from "../../../../assets/images/examples/bad/3.png";
import badExample4 from "../../../../assets/images/examples/bad/4.png";

export const PhotoExamples: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
      {/* Good examples */}
      <div className="bg-gray-700 rounded-lg p-4">
        <div className="mb-2 flex items-center">
          <svg
            className="mr-2 h-5 w-5 text-green-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <Heading as="h3" size="md" className="text-sm sm:text-lg">
            Good Photo Examples
          </Heading>
        </div>
        <Text size="sm" variant="default" className="mb-3 text-xs sm:text-sm">
          We need a close-up selfie of one person, facing the camera and smiling
        </Text>
        <div className="grid grid-cols-2 gap-2">
          {[
            { src: goodExample1, alt: "Good example 1" },
            { src: goodExample2, alt: "Good example 2" },
            { src: goodExample3, alt: "Good example 3" },
            { src: goodExample4, alt: "Good example 4" },
          ].map((image, index) => (
            <div
              key={`good-${index}`}
              className="aspect-square overflow-hidden rounded-md bg-gray-600"
            >
              <Image
                src={image.src}
                alt={image.alt}
                aspectRatio="1:1"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bad examples */}
      <div className="bg-gray-700 rounded-lg p-4">
        <div className="mb-2 flex items-center">
          <svg
            className="mr-2 h-5 w-5 text-red-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
          <Heading as="h3" size="md" className="text-sm sm:text-lg">
            Bad Photo Examples
          </Heading>
        </div>
        <Text size="sm" variant="default" className="mb-3 text-xs sm:text-sm">
          Group photos, face covered (sunglasses/mask), animals, badly visible
          face, full-body shots
        </Text>
        <div className="grid grid-cols-2 gap-2">
          {[
            { src: badExample1, alt: "Bad example 1" },
            { src: badExample2, alt: "Bad example 2" },
            { src: badExample3, alt: "Bad example 3" },
            { src: badExample4, alt: "Bad example 4" },
          ].map((image, index) => (
            <div
              key={`bad-${index}`}
              className="aspect-square overflow-hidden rounded-md bg-gray-600"
            >
              <Image
                src={image.src}
                alt={image.alt}
                aspectRatio="1:1"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
