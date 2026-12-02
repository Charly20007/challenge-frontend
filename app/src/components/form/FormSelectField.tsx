import type { ReactNode } from 'react'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { SelectField, type SelectOption } from '@/components/ui'

interface FormSelectFieldProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label?: string
  sheetTitle?: string
  options: SelectOption[]
  placeholder?: string
  className?: string
  footer?: (close: () => void) => ReactNode
  testID?: string
}

/** SelectField conectado a React Hook Form. */
export function FormSelectField<T extends FieldValues>({ control, name, ...props }: FormSelectFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
        <SelectField value={(value as string) ?? ''} onChange={onChange} onBlur={onBlur} error={error?.message} {...props} />
      )}
    />
  )
}
