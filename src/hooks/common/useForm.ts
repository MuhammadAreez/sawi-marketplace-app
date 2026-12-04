import { useCallback, useState } from 'react';

type FormValues = Record<string, string>;

type FieldValidator<T extends FormValues> = (
  value: string,
  values: T,
) => string | undefined;

export type FormValidators<T extends FormValues> = Partial<
  Record<keyof T, FieldValidator<T>>
>;

export type FieldBinding = {
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
};

export function useForm<T extends FormValues>(
  initialValues: T,
  validators: FormValidators<T>,
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const setValue = useCallback((key: keyof T, value: string) => {
    setValues(current => ({ ...current, [key]: value }));
    setErrors(current =>
      current[key] ? { ...current, [key]: undefined } : current,
    );
  }, []);

  const validate = useCallback(() => {
    const nextErrors: Partial<Record<keyof T, string>> = {};
    (Object.keys(validators) as (keyof T)[]).forEach(key => {
      const message = validators[key]?.(values[key], values);
      if (message) nextErrors[key] = message;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [validators, values]);

  const bind = useCallback(
    (key: keyof T): FieldBinding => ({
      value: values[key],
      onChangeText: (value: string) => setValue(key, value),
      error: errors[key],
    }),
    [errors, setValue, values],
  );

  return { values, errors, setValue, validate, bind };
}
