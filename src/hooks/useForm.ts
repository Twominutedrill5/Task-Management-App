import { useCallback, useState, type ChangeEvent } from 'react';

/**
 * A small generic typed form hook. `T` is the shape of the form's values
 * (e.g. TaskFormValues), and `validate` returns a partial error map keyed
 * by the same fields. Generic typing means this hook is reusable for any
 * form in the app, not just tasks.
 */
export function useForm<T extends object>(
  initialValues: T,
  validate: (values: T) => Partial<Record<keyof T, string>>,
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = event.target;
      setValues((prev) => ({ ...prev, [name]: value }) as T);
    },
    [],
  );

  const handleBlur = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors(validate(values));
    },
    [validate, values],
  );

  const validateAll = useCallback((): boolean => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched(
      Object.keys(values).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {} as Partial<Record<keyof T, boolean>>,
      ),
    );
    return Object.keys(nextErrors).length === 0;
  }, [validate, values]);

  const reset = useCallback((next: T = initialValues) => {
    setValues(next);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return { values, errors, touched, setValues, handleChange, handleBlur, validateAll, reset };
}
