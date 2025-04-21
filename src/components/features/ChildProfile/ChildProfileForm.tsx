import React, { useCallback, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../ui/Button";
import { Input } from "../../forms/Input";
import { Select, SelectOption } from "../../forms/Select";
import { RangeInput } from "../../forms/RangeInput";
import {
  childProfileSchema,
  ChildProfileFormData,
} from "../../../types/schemas/child-profile.schema";
import { stepsSharedDataRef } from "../StoryCreation/StoryCreationFlow";

interface ChildProfileFormProps {
  onSubmit: () => void;
  stepsSharedData?: stepsSharedDataRef;
  onPhotoUploadClick?: () => void;
}

const hairColorOptions: SelectOption[] = [
  { value: "black", label: "Black" },
  { value: "brown", label: "Brown" },
  { value: "blonde", label: "Blonde" },
  { value: "red", label: "Red" },
  { value: "gray", label: "Gray" },
  { value: "other", label: "Other" },
];

const eyeColorOptions: SelectOption[] = [
  { value: "brown", label: "Brown" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "hazel", label: "Hazel" },
  { value: "gray", label: "Gray" },
  { value: "other", label: "Other" },
];

const genderOptions: SelectOption[] = [
  { value: "boy", label: "Boy" },
  { value: "girl", label: "Girl" },
];

export const ChildProfileForm: React.FC<ChildProfileFormProps> = ({
  onSubmit,
  stepsSharedData,
  onPhotoUploadClick,
}) => {
  const [imageObjectUrl, setImageObjectUrl] = useState<string | null>(
    stepsSharedData?.uploadedImageSrc || null
  );

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChildProfileFormData>({
    resolver: zodResolver(childProfileSchema),
    defaultValues: {
      name: stepsSharedData?.childProfile?.name || "",
      age: stepsSharedData?.childProfile?.age || 5,
      hairColor: stepsSharedData?.childProfile?.hairColor || "brown",
      eyeColor: stepsSharedData?.childProfile?.eyeColor || "brown",
      gender: stepsSharedData?.childProfile?.gender || "girl",
    },
  });

  const onFormSubmit = useCallback(
    (data: ChildProfileFormData) => {
      if (!stepsSharedData?.uploadedImageFile) {
        return;
      }

      stepsSharedData.childProfile = data;
      onSubmit();
    },
    [stepsSharedData, onSubmit]
  );

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="h-full w-full flex flex-col bg-white dark:bg-gray-800"
    >
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Create Child Profile
        </h2>

        <div className="mb-6 flex flex-col items-center">
          <div
            className="relative mb-4 h-32 w-32 cursor-pointer overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
            onClick={onPhotoUploadClick}
          >
            {imageObjectUrl ? (
              <img
                src={imageObjectUrl}
                alt="Child"
                className="h-full w-full object-cover"
                onError={(e) => {
                  console.error("Error displaying profile image", e);
                  setImageObjectUrl(null);
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-500 dark:text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 transition-opacity hover:opacity-100">
              <span className="text-sm font-medium text-white">
                {stepsSharedData?.uploadedImageFile
                  ? "Change Photo"
                  : "Add Photo"}
              </span>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onPhotoUploadClick}
          >
            {stepsSharedData?.uploadedImageFile
              ? "Change Photo"
              : "Upload Photo"}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                label="Child's Name"
                error={errors.name?.message}
                {...field}
              />
            )}
          />

          <Controller
            name="age"
            control={control}
            render={({ field: { value, onChange, ...field } }) => (
              <RangeInput
                label="Age"
                min={1}
                max={12}
                showValue={true}
                valueLabel=" years old"
                error={errors.age?.message}
                value={value}
                onChange={(e) => onChange(parseInt(e.target.value) || 1)}
                {...field}
              />
            )}
          />

          <Controller
            name="hairColor"
            control={control}
            render={({ field }) => (
              <Select
                label="Hair Color"
                error={errors.hairColor?.message}
                options={hairColorOptions}
                {...field}
              />
            )}
          />

          <Controller
            name="eyeColor"
            control={control}
            render={({ field }) => (
              <Select
                label="Eye Color"
                error={errors.eyeColor?.message}
                options={eyeColorOptions}
                {...field}
              />
            )}
          />

          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <Select
                label="Gender"
                error={errors.gender?.message}
                options={genderOptions}
                {...field}
              />
            )}
          />
        </div>
      </div>

      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-end space-x-4">
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            Create Profile
          </Button>
        </div>
      </div>
    </form>
  );
};
