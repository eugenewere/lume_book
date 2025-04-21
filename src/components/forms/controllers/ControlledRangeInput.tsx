import {
  Controller,
  FieldValues,
  FieldPath,
  ControllerProps,
  useFormContext,
} from "react-hook-form";
import { RangeInput, RangeInputProps } from "../RangeInput";

interface ControlledRangeInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<RangeInputProps, "name"> {
  name: TName;
  rules?: Omit<
    ControllerProps<TFieldValues>["rules"],
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
  defaultValue?: any;
}

export function ControlledRangeInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  defaultValue = 1,
  rules,
  ...inputProps
}: ControlledRangeInputProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const controllerControl = formContext.control;

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={controllerControl}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <RangeInput
          {...inputProps}
          {...field}
          value={field.value ?? defaultValue}
          error={error?.message}
          onChange={(e) => {
            const value = parseInt(e.target.value, 10);
            field.onChange(value);
          }}
        />
      )}
    />
  );
}
