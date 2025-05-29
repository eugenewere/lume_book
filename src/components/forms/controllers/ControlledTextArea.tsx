import {
  Controller,
  FieldValues,
  FieldPath,
  ControllerProps,
  useFormContext,
} from "react-hook-form";
import { TextArea, TextAreaProps } from "../../ui";

interface ControlledTextAreaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<TextAreaProps, "name"> {
  name: TName;
  rules?: Omit<
    ControllerProps<TFieldValues>["rules"],
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
  defaultValue?: string;
}

export function ControlledTextArea<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  defaultValue = "",
  rules,
  ...inputProps
}: ControlledTextAreaProps<TFieldValues, TName>) {
  const formContext = useFormContext<TFieldValues>();
  const controllerControl = formContext.control;

  return (
    <Controller<TFieldValues, TName>
      name={name}
      control={controllerControl}
      rules={rules}
      defaultValue={defaultValue as unknown as TFieldValues[TName]}
      render={({ field, fieldState: { error } }) => (
        <TextArea
          {...inputProps}
          {...field}
          value={field.value ?? ""}
          error={error?.message}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            field.onChange(e.target.value)
          }
        />
      )}
    />
  );
}

export default ControlledTextArea;
