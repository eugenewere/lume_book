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
import { BookCreationStep } from "../StoryCreation/StoryCreationFlow";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { useSelector } from "react-redux";
import { flowsSelectors } from "../../../store/flows/flows.selectors";

interface ChildProfileFormProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

const hairColorOptions: SelectOption[] = [
  { value: "black", label: "Black" },
  { value: "brown", label: "Brown" },
  { value: "blonde", label: "Blonde" },
  { value: "red", label: "Red" },
  { value: "gray", label: "Gray" },
  { value: "other", label: "Other" },
];

const hairStyleOptions: SelectOption[] = [
  { value: "straight", label: "Straight" },
  { value: "wavy", label: "Wavy" },
  { value: "curly", label: "Curly" },
  { value: "coily", label: "Coily" },
  { value: "short", label: "Short" },
  { value: "long", label: "Long" },
  { value: "bald", label: "Bald" },
  { value: "other", label: "Other" },
];

const skinToneOptions: SelectOption[] = [
  { value: "fair", label: "Fair" },
  { value: "light", label: "Light" },
  { value: "medium", label: "Medium" },
  { value: "olive", label: "Olive" },
  { value: "tan", label: "Tan" },
  { value: "brown", label: "Brown" },
  { value: "dark", label: "Dark" },
  { value: "deepDark", label: "Deep Dark" },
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
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const originalChildImageUrl = childProfile?.originalChildImageUrl;
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);

  const [imageObjectUrl, setImageObjectUrl] = useState<string | null>(
    originalChildImageUrl || null
  );

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChildProfileFormData>({
    resolver: zodResolver(childProfileSchema),
    defaultValues: {
      name: childProfile?.name || "",
      age: childProfile?.age || 5,
      hairColor: childProfile?.hairColor || "brown",
      hairStyle: childProfile?.hairStyle || "straight",
      eyeColor: childProfile?.eyeColor || "brown",
      skinTone: childProfile?.skinTone || "fair",
      gender: childProfile?.gender || "girl",
    },
  });

  const onFormSubmit = useCallback(
    (data: ChildProfileFormData) => {
      if (!originalChildImageUrl) {
        dispatch(
          flowsActions.setBookCreationFlowStep(BookCreationStep.PHOTO_UPLOAD)
        );
        return;
      }

      if (selectedStoryId) {
        dispatch(flowsActions.setBookCreationChildProfile(data));
        handleStepNavigation(BookCreationStep.STORY_PREVIEW);
        return;
      }

      dispatch(flowsActions.setBookCreationChildProfile(data));
      handleStepNavigation(BookCreationStep.STORY_SELECTION);
    },
    [handleStepNavigation, originalChildImageUrl, selectedStoryId]
  );

  const handlePhotoUploadClick = useCallback(() => {
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStep.PHOTO_UPLOAD)
    );
  }, []);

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
            onClick={handlePhotoUploadClick}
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
                {originalChildImageUrl ? "Change Photo" : "Add Photo"}
              </span>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePhotoUploadClick}
          >
            {originalChildImageUrl ? "Change Photo" : "Upload Photo (Required)"}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                label="Child's Name"
                required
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
                required
                min={1}
                max={12}
                showValue={true}
                valueLabel=" years old"
                error={errors.age?.message}
                value={value || 1}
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
                required
                error={errors.hairColor?.message}
                options={hairColorOptions}
                {...field}
              />
            )}
          />

          <Controller
            name="hairStyle"
            control={control}
            render={({ field }) => (
              <Select
                label="Hair Style"
                required
                error={errors.hairStyle?.message}
                options={hairStyleOptions}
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
                required
                error={errors.eyeColor?.message}
                options={eyeColorOptions}
                {...field}
              />
            )}
          />

          <Controller
            name="skinTone"
            control={control}
            render={({ field }) => (
              <Select
                label="Skin Tone"
                required
                error={errors.skinTone?.message}
                options={skinToneOptions}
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
                required
                error={errors.gender?.message}
                options={genderOptions}
                {...field}
              />
            )}
          />
        </div>
      </div>

      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="text-red-500">*</span> Required fields
          </p>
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
      </div>
    </form>
  );
};
