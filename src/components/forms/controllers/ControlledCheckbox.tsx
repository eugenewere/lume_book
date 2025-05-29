import {
  Controller,
  FieldValues,
  FieldPath,
  ControllerProps,
  useFormContext,
} from "react-hook-form";
import { Checkbox, CheckboxProps } from "../../ui";

interface ControlledCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<CheckboxProps, "name"> {
  name: TName;
  rules?: Omit<
    ControllerProps<TFieldValues>["rules"],
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
  defaultValue?: any;
}

export function ControlledCheckbox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  defaultValue,
  rules,
  ...checkboxProps
}: ControlledCheckboxProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const controllerControl = formContext.control;

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={controllerControl}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <Checkbox
          {...checkboxProps}
          checked={field.value}
          error={error?.message}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            field.onChange(e.target.checked)
          }
          onBlur={field.onBlur}
          ref={field.ref}
        />
      )}
    />
  );
}

export default ControlledCheckbox;
