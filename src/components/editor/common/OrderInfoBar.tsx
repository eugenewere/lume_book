import React from "react";

interface OrderInfoBarProps {
  orderId: string;
}

export const OrderInfoBar: React.FC<OrderInfoBarProps> = ({ orderId }) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 py-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 flex flex-wrap items-center justify-end">
          <span className="mr-2">Order ID:</span>
          <span className="font-mono bg-white/80 dark:bg-gray-800/80 px-2 py-0.5 rounded">
            {orderId}
          </span>
        </div>
      </div>
    </div>
  );
};
