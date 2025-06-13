import React, { useCallback, useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Card,
  CardBody,
  FormField,
  Select,
  SelectOption,
} from "../../ui";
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
import { authSelectors } from "../../../store/auth/auth.selectors";
import { ProfileSelector } from "./ProfileSelection";
import { ChildProfile } from "../../../types/child/child.types";
import { flowsThunkActions } from "../../../store/flows/flows-builders/flows.thunk-builder";
import { ApiResponse } from "../../../types/api-base";
import { UpdateUserChildProfileResponse } from "../../../types/user/UpdateUserChildProfile.type";

interface ChildProfileFormProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

const hairColorOptions: SelectOption[] = [
  { value: "", label: "Select hair color", disabled: true },
  { value: "black", label: "Black" },
  { value: "brown", label: "Brown" },
  { value: "blonde", label: "Blonde" },
  { value: "red", label: "Red" },
  { value: "gray", label: "Gray" },
  { value: "other", label: "Other" },
];

const hairStyleOptions: SelectOption[] = [
  { value: "", label: "Select hair style", disabled: true },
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
  { value: "", label: "Select skin tone", disabled: true },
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
  { value: "", label: "Select eye color", disabled: true },
  { value: "brown", label: "Brown" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "hazel", label: "Hazel" },
  { value: "gray", label: "Gray" },
  { value: "other", label: "Other" },
];

const genderOptions: SelectOption[] = [
  { value: "", label: "Select gender", disabled: true },
  { value: "boy", label: "Boy" },
  { value: "girl", label: "Girl" },
];

const DEFAULT_VALUES: ChildProfileFormData = {
  name: "",
  age: 5,
  hairColor: "",
  hairStyle: "",
  eyeColor: "",
  skinTone: "",
  gender: "boy",
};

export const ChildProfileForm: React.FC<ChildProfileFormProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);

  const defaultValues = useMemo(() => {
    if (childProfile) {
      return {
        ...childProfile,
      };
    }
    return DEFAULT_VALUES;
  }, [childProfile]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChildProfileFormData>({
    resolver: zodResolver(childProfileSchema),
    defaultValues,
  });

  useEffect(() => {
    if (childProfile) {
      reset(defaultValues);
    }
  }, [childProfile, reset, defaultValues]);

  const navigateToNextStep = useCallback(() => {
    if (!isAuthenticated) {
      handleStepNavigation(BookCreationStep.AUTH);
      return;
    }

    if (selectedStoryId) {
      handleStepNavigation(BookCreationStep.STORY_PREVIEW);
      return;
    }

    if (childProfile?._id) {
      handleStepNavigation(BookCreationStep.STORY_SELECTION);
      return;
    }

    handleStepNavigation(BookCreationStep.PHOTO_UPLOAD);
  }, [handleStepNavigation, selectedStoryId, isAuthenticated, childProfile]);

  const handleSaveOrUpdateChildProfile = useCallback(
    async (data: ChildProfile) => {
      if (data._id) {
        const childProfileUpdateResponse = (
          await dispatch(
            flowsThunkActions.updateUserChildProfileThunk({
              childProfile: {
                ...data,
                originalChildImageUrl: childProfile?.originalChildImageUrl,
                _id: childProfile?._id,
              },
            })
          )
        ).payload as ApiResponse<UpdateUserChildProfileResponse>;

        if (
          !childProfileUpdateResponse.isSucceeded ||
          !childProfileUpdateResponse.data
        )
          return;

        navigateToNextStep();
        return;
      }

      dispatch(flowsActions.setBookCreationChildProfile(data));
      navigateToNextStep();
    },
    [navigateToNextStep, childProfile, dispatch]
  );

  const onFormSubmit = useCallback(
    (data: ChildProfileFormData) => {
      const existingChildProfile = {
        ...data,
        _id: childProfile?._id,
        originalChildImageUrl: childProfile?.originalChildImageUrl,
      };

      handleSaveOrUpdateChildProfile(existingChildProfile);
    },
    [childProfile, handleSaveOrUpdateChildProfile]
  );

  const handleResetForm = useCallback(() => {
    reset(DEFAULT_VALUES);
    dispatch(flowsActions.clearBookCreationChildProfile());
  }, [reset, dispatch]);

  const handleLoginClick = useCallback(() => {
    window.location.href = "/login";
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="h-full w-full flex flex-col bg-white dark:bg-gray-800"
    >
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Child Profile
        </h2>

        {/* Login section for unauthenticated users */}
        {!isAuthenticated && (
          <div className="mb-6">
            <Card variant="outline">
              <CardBody>
                <div className="text-center space-y-4">
                  <p className="text-gray-600 dark:text-gray-300">
                    Sign in to save and manage multiple child profiles
                  </p>
                  <Button
                    variant="solid"
                    colorScheme="primary"
                    onClick={handleLoginClick}
                    size="sm"
                  >
                    Sign In
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Profile selector (show only when authenticated) */}
        {isAuthenticated && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Saved Profiles
            </h3>
            <Card variant="outline">
              <CardBody>
                <ProfileSelector
                  onCreateNewProfileClick={handleResetForm}
                  onNavigateToNextStep={handleStepNavigation}
                  onResetForm={handleResetForm}
                />
              </CardBody>
            </Card>
          </div>
        )}

        {/* Create/Edit profile form */}
        <div className="w-full">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {childProfile?._id ? "Edit Profile" : "Create New Profile"}
          </h3>
          <Card variant="outline">
            <CardBody>
              <div className="grid gap-6 md:grid-cols-2">
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <FormField
                      label="Child's Name"
                      required
                      error={errors.name?.message}
                      placeholder="Enter child's name"
                      {...field}
                    />
                  )}
                />

                <Controller
                  name="age"
                  control={control}
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormField label="Age" required error={errors.age?.message}>
                      <RangeInput
                        min={1}
                        max={12}
                        showValue={true}
                        valueLabel=" years old"
                        value={value || 1}
                        onChange={(e) =>
                          onChange(parseInt(e.target.value) || 1)
                        }
                        {...field}
                      />
                    </FormField>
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

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-red-500">*</span> Required fields
                  </p>
                  <div className="flex justify-end space-x-4">
                    <Button
                      type="submit"
                      variant="solid"
                      colorScheme="primary"
                      isLoading={isSubmitting}
                      disabled={isSubmitting}
                      size="sm"
                      className="text-xs sm:text-sm"
                    >
                      {childProfile?._id ? "Update Profile" : "Create Profile"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </form>
  );
};
