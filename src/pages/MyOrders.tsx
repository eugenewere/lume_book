import { useState } from 'react';
import { MetaTags } from "../components/seo/MetaTags.tsx";
import { MyOrdersCard } from '../components/ui/molecules/ImageCard';
import { OrderDetailsModal } from '../components/features/MyOrders/OrderDetailsModal';

interface Order {
  id: string;
  title: string;
  description: string;
  images: string[];
}

export const MyOrderPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock data - replace with your actual data fetching logic
  const orders: Order[] = Array(20).fill(0).map((_, index) => ({
    id: `order-${index + 1}`,
    title: `Boy Child Story ${index + 1}`,
    description: `"What's to wonder about water?", you might ask. Professor Ture will tell you why. Filled with compelling illustrations, this free children's book takes a dive into a whirlpool of knowledge. This is a detailed description of the story that will be shown in the modal.`,
    images: [
      `https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10001/boy.png`,
      `https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10001/girl.png`,
      `https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10005/boy.png`,
      `https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10005/girl.png`,
      `https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10007/boy.png`,
      "https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10008/boy.png",
      "https://whimsy-ai-uploads.s3.us-east-2.amazonaws.com/books_catalogue/KE/10008/girl.png"
    ].filter(Boolean) // Remove any undefined URLs
  }));

  const handleCardClick = (order: Order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  return (
    <>
      <MetaTags />
      <section className="relative py-20 overflow-hidden">
        <div className="text-center mb-12 pt-10">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              My Orders
            </h1>
            <p className="mt-4 text-xl text-gray-500 dark:text-gray-300">
              A List of all your orders
            </p>
        </div>
        <div className="container  mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <MyOrdersCard
              key={order.id}
              imageSrc={order.images[Math.floor(Math.random() * order.images.length)]} // Show first image as thumbnail
              imageAlt={order.title}
              aspectRatio="4/3"
              onClick={() => handleCardClick(order)}
            >
              <h3 className="text-lg font-semibold">{order.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                {order.description}
              </p>
            </MyOrdersCard>
          ))}
        </div>
      </section>

      {selectedOrder && (
        <OrderDetailsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          order={selectedOrder}
        />
      )}
    </>
    )
};