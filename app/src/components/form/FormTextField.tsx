import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { TextField, type TextFieldProps } from '@/components/ui'

type FormTextFieldProps<T extends FieldValues> = Omit<TextFieldProps, 'value' | 'onChangeText' | 'error'> & {
  control: Control<T>
  name: Path<T>
  /** Error que viene de la API para este campo (p. ej. DUPLICATE_DNI). */
  apiError?: string | null
}

/** TextField conectado a React Hook Form. */
export function FormTextField<T extends FieldValues>({ control, name, apiError, ...props }: FormTextFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur, ref }, fieldState: { error } }) => (
        <TextField
          ref={ref}
          value={(value as string) ?? ''}
          onChangeText={onChange}
          onBlur={onBlur}
          error={error?.message ?? apiError}
          {...props}
        />
      )}
    />
  )
}
