import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MetaTags } from "../components/seo/MetaTags.tsx";
import { MyOrdersCard } from '../components/ui/molecules/ImageCard';
import { OrderDetailsModal } from '../components/features/MyOrders/OrderDetailsModal';
import {H1, Paragraph} from "../components/ui";
import { fetchOrdersData } from '../store/orders/order-builders/orders.thunks';
import type { AppDispatch } from '../store';
import { selectOrders, selectOrdersLoading } from '../store/orders/orders.selectors';
import { Order } from '../types/orders/order.type';

export const MyOrderPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const dispatch = useDispatch<AppDispatch>();
  const orders = useSelector(selectOrders);
  const loading = useSelector(selectOrdersLoading);

  useEffect(() => {
    dispatch(fetchOrdersData());
  }, [dispatch]);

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
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 pt-10">
            <H1 size="3xl" className="text-center font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              My Orders
            </H1>
            <Paragraph className="text-center text-xl text-gray-500 dark:text-gray-300">
              A list of all your orders
            </Paragraph>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <Paragraph className="text-center text-gray-500 dark:text-gray-400 text-lg">
                You don't have any orders yet.
              </Paragraph>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.map((order) => (
                <MyOrdersCard
                  key={order.id}
                  order={order}
                  onClick={() => handleCardClick(order)}
                />
              ))}
            </div>
          )}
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