import React from 'react';
import { Card, CardBody } from '../Card';
import { cn } from '../../../../utils/cn';
import { Image } from "../../atoms/Image";
import { H3 } from "../../atoms/Heading";
import {Order} from "../../../../models/order.model.ts";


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
          src={order.storyDetails.pages.map((el) => el.imageUrl)[0] || ""}
          alt={order.storyDetails.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardBody className="p-4">
        <H3 size="md" className="font-semibold">{order.storyDetails.title}</H3>
      </CardBody>
    </Card>
  );
};

export default MyOrdersCard;
