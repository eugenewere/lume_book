import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, X, ArrowRight, Trash2 } from "lucide-react";
import { useAppDispatch } from "../../../store";
import { cartSelectors } from "../../../store/cart/cart.selectors";
import { cartActions } from "../../../store/cart/cart.slice";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { flowsActions } from "../../../store/flows/flows.actions";
import {
  Button,
  Card,
  CardBody,
  H3,
  Paragraph,
  Badge,
  Modal,
  ModalContent,
  ModalOverlay,
} from "../../ui";
import { ROUTES } from "../../../constants/app.constants";

export const GlobalCartDrawer: React.FC = () => {
  const order = useSelector(cartSelectors.selectActiveOrder);
  const selectedDeliveryOption = useSelector(
    editorSelectors.selectedDeliveryOption
  );
  const isVisible = useSelector(cartSelectors.selectIsDrawerVisible);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (!order) return null;

  const handleContinueOrder = () => {
    dispatch(cartActions.toggleCartDrawer());
    navigate(`/delivery-selection?orderId=${order._id}`);
  };

  const handlePreviewBook = () => {
    dispatch(cartActions.toggleCartDrawer());
    navigate(`${ROUTES.EDITOR_PREVIEW}/${order._id}`);
  };

  const handleClearCart = () => {
    dispatch(cartActions.clearCart());
    dispatch(flowsActions.startBookCreation());
    navigate(ROUTES.HOME);
  };

  const handleClose = () => {
    dispatch(cartActions.toggleCartDrawer());
  };

  return (
    <Modal isOpen={isVisible} onClose={handleClose}>
      <ModalOverlay />
      <ModalContent className="fixed inset-0 md:right-0 md:top-0 md:left-auto md:w-full md:max-w-sm h-screen max-h-none rounded-none">
        <div className="p-4 md:p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <H3 size="md" weight="semibold">
                Your Order
              </H3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Order Summary */}
          <Card variant="outline" className="mb-4 md:mb-6">
            <CardBody className="p-3 md:p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-12 md:w-12 md:h-16 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-md flex items-center justify-center text-xl md:text-2xl">
                  📚
                </div>
                <div className="flex-1">
                  <H3 size="sm" weight="medium" className="mb-1">
                    {order.storyDetails.title}
                  </H3>
                  <Paragraph
                    size="xs"
                    className="text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Custom story for {order.profileInfo.name}
                  </Paragraph>
                  {selectedDeliveryOption && (
                    <Badge variant="outline" size="sm">
                      {selectedDeliveryOption.deliveryMethod === "digital"
                        ? "📱 Digital Download"
                        : "📦 Physical Book"}
                    </Badge>
                  )}
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button
              fullWidth
              colorScheme="primary"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={handleContinueOrder}
              className="py-3 md:py-2"
            >
              Continue to Checkout
            </Button>

            <Button
              variant="outline"
              fullWidth
              onClick={handlePreviewBook}
              className="py-3 md:py-2"
            >
              Preview Book
            </Button>

            {/* Clear Cart Option */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-4">
              <Paragraph
                size="xs"
                className="text-gray-500 dark:text-gray-400 mb-2 text-center"
              >
                Want to start a new book instead?
              </Paragraph>
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                leftIcon={<Trash2 className="w-4 h-4" />}
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20 py-2"
              >
                Clear & Start New Book
              </Button>
            </div>
          </div>

          {/* Info */}
          <Paragraph
            size="xs"
            className="text-center text-gray-500 dark:text-gray-400 mt-4 md:mt-6"
          >
            Your order is saved and ready whenever you are!
          </Paragraph>
        </div>
      </ModalContent>
    </Modal>
  );
};
