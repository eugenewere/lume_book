import {
  Controller,
  FieldValues,
  FieldPath,
  ControllerProps,
  useFormContext,
} from "react-hook-form";
import { Select, SelectProps } from "../Select";

interface ControlledSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<SelectProps, "name"> {
  name: TName;
  rules?: Omit<
    ControllerProps<TFieldValues>["rules"],
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
  defaultValue?: any;
}

export function ControlledSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  defaultValue,
  rules,
  ...selectProps
}: ControlledSelectProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const controllerControl = formContext.control;

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={controllerControl}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <Select
          {...selectProps}
          {...field}
          error={error?.message}
          onChange={(e) => field.onChange(e.target.value)}
        />
      )}
    />
  );
}

export default ControlledSelect;
