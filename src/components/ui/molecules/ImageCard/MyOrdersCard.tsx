import React from 'react';
import { Card, CardBody } from '../Card';
import { cn } from '../../../../utils/cn';
import { Image } from "../../atoms/Image";
import { H3 } from "../../atoms/Heading";
import { Order } from '../../../../types/orders/order.type';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
};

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
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>
      </div>
      <CardBody className="p-4">
        <div className="flex justify-between items-start">
          <H3 size="md" className="font-semibold">{order.title}</H3>
          <span className="text-xs text-gray-500">
            {new Date(order.createdAt).toLocaleDateString()}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2 text-sm">
          {order.description}
        </p>
      </CardBody>
    </Card>
  );
};

export default MyOrdersCard;
