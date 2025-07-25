import React, { ReactNode } from 'react';
import { Card, CardBody } from '../Card';
import { cn } from '../../../../utils/cn';

export interface ImageCardProps {
  /**
   * Image source URL
   */
  imageSrc: string;
  /**
   * Alt text for the image
   */
  imageAlt: string;
  /**
   * Content to display below the image
   */
  children?: ReactNode;
  /**
   * Additional class names for the card
   */
  className?: string;
  /**
   * Aspect ratio of the image (width/height)
   * @default '16/9'
   */
  aspectRatio?: string;
  /**
   * Callback when the card is clicked
   */
  onClick?: () => void;
}

/**
 * A card component that displays an image with optional content below it.
 * Follows the project's design system and is fully customizable.
 */
export const ImageCard: React.FC<ImageCardProps> = ({
  imageSrc,
  imageAlt,
  children,
  className,
  aspectRatio = '16/9',
  onClick,
}) => {
  return (
    <Card 
      variant="elevated"
      className={cn(
        'overflow-hidden transition-all duration-200',
        'hover:shadow-lg hover:-translate-y-0.5',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      isHoverable={!!onClick}
      isPressable={!!onClick}
    >
      <div 
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio,
        }}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      {children && (
        <CardBody className="p-4">
          {children}
        </CardBody>
      )}
    </Card>
  );
};

export default ImageCard;
