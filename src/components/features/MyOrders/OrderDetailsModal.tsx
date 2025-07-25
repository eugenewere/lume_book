import { Modal, ModalBody, ModalHeader } from '../../ui/molecules/Modal';
import { Carousel } from '../../ui/Carousel';
import { cn } from '../../../utils/cn';
import {H2, H3, H4, Image} from "../../ui";

interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: {
    id: string;
    title: string;
    description: string;
    images: string[];
    // Add more order details as needed
  };
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalHeader onClose={onClose} className="flex items-center justify-between">
        <H2 size="lg" className=" font-semibold">{order.title}</H2>
      </ModalHeader>
      <ModalBody className="space-y-6">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
          <Carousel autoSlide={false} className="h-full">
            {order.images.map((image, index) => (
              <div 
                key={index} 
                className={cn(
                  "h-full w-full flex-shrink-0 ",
                  "flex items-center justify-center"
                )}
              >
                <Image
                  src={image}
                  alt={`${order.title} - ${index + 1}`}
                  className="h-full w-full object-cover rounded-lg  "
                />
              </div>
            ))}
          </Carousel>
        </div>
        <div className="space-y-3">
          <H4 size="md" className="font-semibold text-gray-900 dark:text-white">Story Details</H4>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {order.description}
          </p>
        </div>
      </ModalBody>
    </Modal>
  );
};
