import React, { useRef, ForwardedRef, forwardRef } from "react";
import { Button, Card, CardBody, Heading, Text, Image } from "../../../ui";

interface UploadZoneProps {
  previewUrl?: string;
  isUploading: boolean;
  error?: string;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClearImage: () => void;
  proceedButton?: React.ReactNode;
}

export const UploadZone = forwardRef<HTMLInputElement, UploadZoneProps>(
  (
    {
      previewUrl,
      isUploading,
      error,
      onFileChange,
      onClearImage,
      proceedButton,
    },
    ref
  ) => {
    const innerRef = useRef<HTMLInputElement>(null);
    const fileInputRef = ref || innerRef;

    return (
      <Card variant="filled" className="bg-gray-800 w-full max-w-md mb-6">
        <CardBody className="p-8">
          <div className="flex flex-col items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="mb-4 h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <Heading as="h3" size="lg" className="mb-2 text-lg sm:text-xl">
              Upload File
            </Heading>
            <Text size="sm" variant="muted" align="center" className="mb-4">
              Accepted file types: JPG, JPEG, and PNG
            </Text>

            {previewUrl ? (
              <div className="w-full max-w-xs">
                <div className="mb-4 flex flex-col items-center">
                  <div className="h-32 w-32 mb-2 rounded-full overflow-hidden">
                    <Image
                      src={previewUrl}
                      alt="Uploaded preview"
                      className="h-full w-full object-cover"
                      onLoad={() =>
                        console.log("Preview image loaded successfully")
                      }
                      onError={(e) =>
                        console.error("Error loading preview:", e)
                      }
                    />
                  </div>
                  <Text size="sm" variant="success" className="text-center">
                    Photo uploaded successfully!
                  </Text>
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <Button
                    fullWidth
                    variant="outline"
                    colorScheme="secondary"
                    onClick={onClearImage}
                    size="sm"
                    className="text-xs sm:text-sm"
                  >
                    Upload a different photo
                  </Button>
                  {proceedButton}
                </div>
              </div>
            ) : (
              <div className="w-full max-w-xs">
                <input
                  type="file"
                  id="file-upload"
                  ref={fileInputRef as ForwardedRef<HTMLInputElement>}
                  className="hidden"
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={onFileChange}
                  disabled={isUploading}
                />
                <Button
                  fullWidth
                  variant="solid"
                  colorScheme="primary"
                  disabled={isUploading}
                  isLoading={isUploading}
                  size="sm"
                  className="text-xs sm:text-sm"
                  onClick={() => {
                    if (
                      fileInputRef &&
                      "current" in fileInputRef &&
                      fileInputRef.current
                    ) {
                      fileInputRef.current.click();
                    }
                  }}
                >
                  {isUploading ? "Processing..." : "Choose File"}
                </Button>
              </div>
            )}

            {error && (
              <Text size="sm" variant="error" className="mt-2">
                {error}
              </Text>
            )}

            <Text size="sm" variant="muted" align="center" className="mt-3">
              or drag and drop your image here
            </Text>
          </div>
        </CardBody>
      </Card>
    );
  }
);
