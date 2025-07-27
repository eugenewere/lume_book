import React from "react";
import { Home, MapPin } from "lucide-react";
import { Paragraph, H4, Card, CardBody, Badge } from "../../../ui";
import { PricingTier } from "../../../../models/countryPricing.model";

interface DeliveryOptionsProps {
  requiresPickup: boolean | undefined;
  onDeliveryOptionChange: (requiresPickup: boolean) => void;
  currency?: string;
  selectedTier?: PricingTier;
}

export const DeliveryOptions: React.FC<DeliveryOptionsProps> = ({
  requiresPickup,
  onDeliveryOptionChange,
  selectedTier,
  currency = "$",
}) => {
  // Calculate savings if pickup is cheaper
  const pickupSavings =
    selectedTier?.pickupPrice && selectedTier?.price
      ? (
          parseFloat(selectedTier.price) - parseFloat(selectedTier.pickupPrice)
        ).toFixed(2)
      : null;
  const hasSavings = pickupSavings && parseFloat(pickupSavings) > 0;
  return (
    <div className="max-w-lg mx-auto mt-8">
      <Card
        variant="outline"
        className="bg-white/5 border-white/10 backdrop-blur-sm"
      >
        <CardBody className="p-6">
          <H4
            size="md"
            weight="semibold"
            variant="default"
            className="text-white mb-6 flex items-center gap-2"
          >
            <MapPin className="w-5 h-5 text-blue-400" />
            Choose Your Delivery Option
          </H4>

          <div className="space-y-4">
            {/* Home Delivery Option */}
            <label
              className="flex items-start space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
              onClick={() => onDeliveryOptionChange(false)}
            >
              <input
                type="radio"
                name="delivery"
                value="home"
                checked={requiresPickup === false}
                onChange={() => {}}
                className="mt-2 w-4 h-4 text-blue-600 bg-transparent border-2 border-gray-400 focus:ring-blue-500 focus:ring-2 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Home className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between w-full">
                      <Paragraph
                        size="md"
                        weight="semibold"
                        variant="default"
                        className="text-white"
                      >
                        Home Delivery
                      </Paragraph>
                      {selectedTier && (
                        <Paragraph
                          size="md"
                          weight="bold"
                          className="text-blue-400"
                        >
                          {currency}
                          {selectedTier.price}
                        </Paragraph>
                      )}
                    </div>
                    <Paragraph
                      size="sm"
                      variant="muted"
                      className="text-gray-400"
                    >
                      Delivered to your doorstep
                    </Paragraph>
                  </div>
                </div>
                <Paragraph size="sm" variant="muted" className="text-gray-300">
                  📦 Your premium hardcover book will arrive in 7 business days
                  with free shipping
                </Paragraph>
              </div>
            </label>

            {/* Self Pickup Option */}
            <label
              className="flex items-start space-x-4 cursor-pointer p-4 rounded-xl hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
              onClick={() => onDeliveryOptionChange(true)}
            >
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={requiresPickup === true}
                onChange={() => {}}
                className="mt-2 w-4 h-4 text-blue-600 bg-transparent border-2 border-gray-400 focus:ring-blue-500 focus:ring-2 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between w-full">
                      <Paragraph
                        size="md"
                        weight="semibold"
                        variant="default"
                        className="text-white"
                      >
                        Self Pickup
                      </Paragraph>
                      {selectedTier && (
                        <Paragraph
                          size="md"
                          weight="bold"
                          className="text-green-400"
                        >
                          {currency}
                          {selectedTier.pickupPrice || selectedTier.price}
                        </Paragraph>
                      )}
                    </div>
                    <Paragraph
                      size="sm"
                      variant="muted"
                      className="text-gray-400"
                    >
                      Pick up from our location
                    </Paragraph>
                  </div>
                </div>
                <div className="space-y-2">
                  <Paragraph
                    size="sm"
                    variant="muted"
                    className="text-gray-300"
                  >
                    🏪 Ready for pickup in 5-7 business days from our store
                    location
                  </Paragraph>
                  {hasSavings && (
                    <Badge
                      variant="solid"
                      colorScheme="success"
                      size="sm"
                      className="text-xs"
                    >
                      Save {currency}
                      {pickupSavings}!
                    </Badge>
                  )}
                </div>
              </div>
            </label>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
