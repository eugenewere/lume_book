import React from 'react';
import { Card, CardBody } from '../Card';
import { cn } from '../../../../utils/cn';
import {Image} from "../../atoms/Image";
import {H3} from "../../atoms/Heading";

interface OrderModel {
    id: string;
    title: string;
    description: string;
    images: string[];
}


export interface MyOrdersCardProps {
  order: OrderModel;
  onClick?: () => void;
}

export const MyOrdersCard: React.FC<MyOrdersCardProps> = ({
    order,
  onClick,
}) => {
  return (
    <Card 
      variant="elevated"
      className={cn(
        'overflow-hidden transition-all duration-200 rounded-lg',
        'hover:shadow-lg hover:-translate-y-0.5',
        onClick && 'cursor-pointer',
      )}
      onClick={onClick}
      isHoverable={!!onClick}
      isPressable={!!onClick}
    >
      <div className="relative w-full overflow-hidden rounded-lg aspect-[4/3]" >
        <Image
          src={order.images[Math.floor(Math.random() * order.images.length)]}
          alt={order.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardBody className="pt-4">
          <H3 size="md" className="font-semibold">{order.title}</H3>
          <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
            {order.description}
          </p>
        </CardBody>
    </Card>
  );
};

export default MyOrdersCard;
