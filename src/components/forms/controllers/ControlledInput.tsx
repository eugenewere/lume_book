import {
  Controller,
  FieldValues,
  FieldPath,
  ControllerProps,
  useFormContext,
} from "react-hook-form";
import { Input, InputProps } from "../Input";

interface ControlledInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<InputProps, "name"> {
  name: TName;
  rules?: Omit<
    ControllerProps<TFieldValues>["rules"],
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
  defaultValue?: any;
}

export function ControlledInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  defaultValue = "",
  rules,
  ...inputProps
}: ControlledInputProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const controllerControl = formContext.control;

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={controllerControl}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <Input
          {...inputProps}
          {...field}
          value={field.value ?? ""}
          error={error?.message}
          onChange={(e) => field.onChange(e.target.value)}
        />
      )}
    />
  );
}

export default ControlledInput;
