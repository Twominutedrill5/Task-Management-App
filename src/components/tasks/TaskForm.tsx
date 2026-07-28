import type { FormEvent } from 'react';
import { useForm } from '../../hooks/useForm';
import { emptyTaskFormValues, type TaskFormValues } from '../../types/task';
import { validateTaskForm } from '../../utils/validation';

interface TaskFormProps {
  initialValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
}

export function TaskForm({
  initialValues = emptyTaskFormValues,
  submitLabel,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm<TaskFormValues>(
    initialValues,
    validateTaskForm,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validateAll()) {
      onSubmit(values);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.title && errors.title)}
          aria-describedby="title-error"
        />
        {touched.title && errors.title && (
          <p id="title-error" className="field__error">
            {errors.title}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.description && errors.description)}
          aria-describedby="description-error"
        />
        {touched.description && errors.description && (
          <p id="description-error" className="field__error">
            {errors.description}
          </p>
        )}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.dueDate && errors.dueDate)}
            aria-describedby="dueDate-error"
          />
          {touched.dueDate && errors.dueDate && (
            <p id="dueDate-error" className="field__error">
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      <div className="task-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
