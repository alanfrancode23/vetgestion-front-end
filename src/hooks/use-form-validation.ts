"use client"
import { useForm, type UseFormReturn } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { ZodTypeAny, z } from "zod"

export function useFormValidation<TSchema extends ZodTypeAny>(
  schema: TSchema,
  defaultValues?: Partial<z.infer<TSchema>>,
) {
  const form = useForm<z.infer<TSchema>>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as any,
    mode: "onChange",
  })
  return form as UseFormReturn<z.infer<TSchema>>
}
