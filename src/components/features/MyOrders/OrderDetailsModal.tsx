import { Modal, ModalBody, ModalHeader } from '../../ui/molecules/Modal';
import { Carousel } from '../../ui/Carousel';
import { cn } from '../../../utils/cn';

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
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <ModalHeader onClose={onClose} className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{order.title}</h2>
      </ModalHeader>
      <ModalBody className="space-y-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
          <Carousel autoSlide={false} className="h-full">
            {order.images.map((image, index) => (
              <div 
                key={index} 
                className={cn(
                  "h-full w-full flex-shrink-0",
                  "flex items-center justify-center"
                )}
              >
                <img
                  src={image}
                  alt={`${order.title} - ${index + 1}`}
                  className="h-full w-full object-cover rounded-lg  "
                />
              </div>
            ))}
          </Carousel>
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Story Details</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {order.description}
          </p>
        </div>
      </ModalBody>
      {/*<ModalFooter className="flex justify-end space-x-2">*/}
      {/*  <Button variant="outline" onClick={onClose}>*/}
      {/*    Close*/}
      {/*  </Button>*/}
      {/*  <Button colorScheme="primary">Read Now</Button>*/}
      {/*</ModalFooter>*/}
    </Modal>
  );
};
