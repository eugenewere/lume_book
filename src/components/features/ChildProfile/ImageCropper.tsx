import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Button } from "../../ui";
import { ChevronLeft } from "lucide-react";

// Define Area type for crop area
interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ImageCropperProps {
  imageSrc: string;
  onCropComplete: (croppedImage: File) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

// Function to create a cropped image
const createCroppedImage = async (
  imageSrc: string,
  pixelCrop: Area
): Promise<File> => {
  const image = new Image();
  image.src = imageSrc;

  // Create a canvas and get its context
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  // Set canvas dimensions to the cropped size
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  // Wait for the image to load
  await new Promise((resolve) => {
    image.onload = resolve;
  });

  // Create circular clipping path
  ctx.beginPath();
  ctx.arc(
    pixelCrop.width / 2,
    pixelCrop.height / 2,
    Math.min(pixelCrop.width, pixelCrop.height) / 2,
    0,
    2 * Math.PI
  );
  ctx.clip();

  // Draw the image on the canvas
  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  // Convert canvas to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Canvas is empty"));
          return;
        }
        const file = new File([blob], "profile-photo.jpg", {
          type: "image/jpeg",
          lastModified: Date.now(),
        });
        resolve(file);
      },
      "image/jpeg",
      0.95
    );
  });
};

const ImageCropper: React.FC<ImageCropperProps> = ({
  imageSrc,
  onCropComplete,
  onCancel,
  isLoading = false,
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Test if the image can load
  React.useEffect(() => {
    if (imageSrc) {
      const img = new Image();
      img.onload = () => {
        setImageLoaded(true);
        setImageError(false);
      };
      img.onerror = (error) => {
        setImageError(true);
        setImageLoaded(false);
      };
      img.src = imageSrc;
    }
  }, [imageSrc]);

  // Crop complete callback
  const handleCropComplete = useCallback(
    (croppedArea: any, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  // Handle cropping confirmation
  const handleCropConfirm = useCallback(async () => {
    if (!croppedAreaPixels) return;

    try {
      // Create cropped image
      const croppedImage = await createCroppedImage(
        imageSrc,
        croppedAreaPixels
      );
      onCropComplete(croppedImage);
    } catch (error) {
      console.error("Error creating cropped image:", error);
      // You might want to handle the error or pass it to the parent
    }
  }, [croppedAreaPixels, imageSrc, onCropComplete]);

  return (
    <div className="flex flex-col w-full h-full bg-[#1e2635] text-white overflow-hidden">
      <div className="flex items-center justify-between py-4 px-6 border-b border-gray-700 w-full">
        <Button
          onClick={onCancel}
          variant="ghost"
          colorScheme="secondary"
          size="sm"
          leftIcon={<ChevronLeft size={20} />}
          aria-label="Cancel crop"
        >
          Cancel
        </Button>
        <h1 className="text-xl font-medium text-white">Crop Photo</h1>
        <div className="w-16"></div>
      </div>

      <div className="flex-1 w-full overflow-hidden flex flex-col">
        {/* Cropper container */}
        <div className="relative flex-1 w-full min-h-[400px]">
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-red-100 text-red-800 p-4">
              <div className="text-center">
                <p className="mb-2">Failed to load image</p>
                <p className="text-sm">Please try a different image</p>
                <Button onClick={onCancel} className="mt-4">
                  Go Back
                </Button>
              </div>
            </div>
          ) : (
            <>
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={handleCropComplete}
                style={{
                  containerStyle: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "#1e2635",
                  },
                }}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-white">
                  Loading image...
                </div>
              )}
            </>
          )}
        </div>

        {/* Controls */}
        <div className="p-6 bg-gray-800 border-t border-gray-700">
          <div className="mb-4">
            <label className="text-sm text-gray-400 mb-1 block">Zoom</label>
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-labelledby="Zoom"
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              colorScheme="secondary"
              fullWidth
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button
              variant="solid"
              colorScheme="primary"
              fullWidth
              onClick={handleCropConfirm}
              isLoading={isLoading}
            >
              Apply Crop
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;
