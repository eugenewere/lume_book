import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { flowsSelectors } from "../store/flows/flows.selectors";

// Simple in-memory cache
const fileCache = new Map<string, File>();

export function useUploadedImageFile() {
  const [file, setFile] = useState<File | undefined>(undefined);
  const imageMetadata = useSelector(flowsSelectors.uploadedImageMetadata);
  const imageSrc = useSelector(flowsSelectors.uploadedImageSrc);

  useEffect(() => {
    if (!imageSrc || !imageMetadata) {
      setFile(undefined);
      return;
    }

    if (fileCache.has(imageSrc)) {
      const cachedFile = fileCache.get(imageSrc);
      if (cachedFile) {
        setFile(cachedFile);
        return;
      }
    }

    let canceled = false;

    async function createFile() {
      try {
        const response = await fetch(imageSrc!);
        const blob = await response.blob();

        if (!canceled) {
          const fileName = imageMetadata!.fileName || "image.jpg";
          const fileType = imageMetadata!.type || blob.type;
          const lastModifiedDate = imageMetadata!.lastModified || Date.now();

          const newFile = new File([blob], fileName, {
            type: fileType,
            lastModified: lastModifiedDate,
          });
          fileCache.set(imageSrc!, newFile);
          setFile(newFile);
        }
      } catch (error) {
        console.error("Error creating File:", error);
      }
    }

    createFile();

    return () => {
      canceled = true;
    };
  }, [imageSrc, imageMetadata]);

  return file;
}
