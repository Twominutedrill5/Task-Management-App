/**
 * Core domain types for the Task Management Application.
 * Centralizing these types keeps the shape of a "Task" consistent
 * across context, hooks, forms, and components.
 */

export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null; // ISO date string, nullable when no due date is set
  ownerId: string; // Auth0 'sub' of the user who owns this task
  createdAt: string;
  updatedAt: string;
}

/**
 * Shape used by the Task form for both create and edit flows.
 * Kept separate from `Task` because the form never supplies
 * id/ownerId/createdAt/updatedAt — those are derived by the app.
 */
export interface TaskFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string; // empty string means "no due date" in form state
}

export const emptyTaskFormValues: TaskFormValues = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
};

/**
 * Validation errors keyed by field name. A field is present in this
 * object only when it currently has an error.
 */
export type TaskFormErrors = Partial<Record<keyof TaskFormValues, string>>;

export interface TaskFilters {
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  query: string;
}

export const defaultTaskFilters: TaskFilters = {
  status: 'all',
  priority: 'all',
  query: '',
};
