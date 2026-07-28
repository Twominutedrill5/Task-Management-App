import type { TaskFormErrors, TaskFormValues } from '../types/task';

const TITLE_MAX_LENGTH = 80;
const DESCRIPTION_MAX_LENGTH = 500;

/**
 * Validates task form values and returns a map of field -> error message.
 * An empty object means the form is valid. Kept as a pure function so it
 * can be unit tested without rendering any component.
 */
export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};

  const trimmedTitle = values.title.trim();
  if (trimmedTitle.length === 0) {
    errors.title = 'Title is required.';
  } else if (trimmedTitle.length > TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TITLE_MAX_LENGTH} characters or fewer.`;
  }

  if (values.description.trim().length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`;
  }

  if (values.dueDate) {
    const parsed = new Date(values.dueDate);
    if (Number.isNaN(parsed.getTime())) {
      errors.dueDate = 'Enter a valid date.';
    }
  }

  return errors;
}

export function hasErrors(errors: TaskFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
