import {
  useForm,
  UseFormProps,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, ZodType } from "zod";

/**
 * Custom hook for form validation with react-hook-form and zod
 */
export function useFormWithValidation<
  TFormValues extends FieldValues,
  Schema extends ZodType<any, any, any>
>(
  schema: Schema,
  options?: Omit<UseFormProps<TFormValues>, "resolver">
): UseFormReturn<z.infer<Schema>> {
  return useForm<z.infer<Schema>>({
    ...options,
    resolver: zodResolver(schema),
  });
}
