'use client';

import { useState } from 'react';

type Validators<T> = { [K in keyof T]?: (value: T[K], values: T) => string | null };

/** Простое состояние формы: значения, ошибки полей и проверка перед отправкой */
export function useForm<T extends Record<string, unknown>>(initialValues: T, validators: Validators<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [dirty, setDirty] = useState<Partial<Record<keyof T, boolean>>>({});

  const validateField = <K extends keyof T>(field: K, nextValues: T) =>
    validators[field]?.(nextValues[field], nextValues) ?? null;

  const setField = <K extends keyof T>(field: K, value: T[K]) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setDirty((current) => ({ ...current, [field]: true }));
    // Поля с ошибкой перепроверяем сразу: например, «Пароли не совпадают» исчезнет, когда исправят первый пароль
    setErrors((current) => {
      const next = { ...current };
      (Object.keys(current) as (keyof T)[]).forEach((key) => {
        if (current[key]) next[key] = validateField(key, nextValues) ?? undefined;
      });
      return next;
    });
  };

  /** Проверяем поле при уходе из него, только если пользователь уже что-то вводил */
  const blurField = (field: keyof T) => {
    if (!dirty[field]) return;
    setErrors((current) => ({ ...current, [field]: validateField(field, values) ?? undefined }));
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof T, string>> = {};
    (Object.keys(validators) as (keyof T)[]).forEach((field) => {
      const error = validateField(field, values);
      if (error) nextErrors[field] = error;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const setFieldErrors = (fieldErrors: Partial<Record<keyof T, string>>) =>
    setErrors((current) => ({ ...current, ...fieldErrors }));

  return { values, errors, setField, blurField, validate, setFieldErrors };
}
