import React from 'react';
import { Card, CardBody } from '../Card';
import { cn } from '../../../../utils/cn';
import { Image } from "../../atoms/Image";
import { H3 } from "../../atoms/Heading";
import { Order } from '../../../../types/orders/order.type';
import {Paragraph} from "../../atoms/Text";


export interface MyOrdersCardProps {
  order: Order;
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
      <div className="relative w-full overflow-hidden rounded-lg aspect-[4/3]">
        <Image
          src={order.images[0] || ''}
          alt={order.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardBody className="p-4">
        <H3 size="md" className="font-semibold">{order.title}</H3>
        <Paragraph className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2 text-sm">
          {order.description}
        </Paragraph>
      </CardBody>
    </Card>
  );
};

export default MyOrdersCard;
