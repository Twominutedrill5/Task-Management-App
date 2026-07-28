import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Task, TaskFormValues } from '../types/task';

const STORAGE_KEY = 'taskboard.tasks.v1';

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
}

type TaskAction =
  | { type: 'LOAD'; payload: Task[] }
  | { type: 'ADD'; payload: Task }
  | { type: 'UPDATE'; payload: Task }
  | { type: 'DELETE'; payload: { id: string } };

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'LOAD':
      return { tasks: action.payload, isLoading: false };
    case 'ADD':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.payload.id ? action.payload : task)),
      };
    case 'DELETE':
      return { ...state, tasks: state.tasks.filter((task) => task.id !== action.payload.id) };
    default:
      return state;
  }
}

interface TaskContextValue {
  tasks: Task[];
  isLoading: boolean;
  getTaskById: (id: string) => Task | undefined;
  addTask: (values: TaskFormValues, ownerId: string) => Task;
  updateTask: (id: string, values: TaskFormValues) => Task | undefined;
  deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

function readFromStorage(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Corrupt or inaccessible storage should never crash the app.
    return [];
  }
}

function writeToStorage(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage write failures (e.g. private browsing quota errors).
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, { tasks: [], isLoading: true });

  useEffect(() => {
    dispatch({ type: 'LOAD', payload: readFromStorage() });
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      writeToStorage(state.tasks);
    }
  }, [state.tasks, state.isLoading]);

  const getTaskById = useCallback(
    (id: string) => state.tasks.find((task) => task.id === id),
    [state.tasks],
  );

  const addTask = useCallback((values: TaskFormValues, ownerId: string): Task => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: uuidv4(),
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      priority: values.priority,
      dueDate: values.dueDate || null,
      ownerId,
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: 'ADD', payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback(
    (id: string, values: TaskFormValues): Task | undefined => {
      const existing = state.tasks.find((task) => task.id === id);
      if (!existing) return undefined;

      const updated: Task = {
        ...existing,
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
        priority: values.priority,
        dueDate: values.dueDate || null,
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: 'UPDATE', payload: updated });
      return updated;
    },
    [state.tasks],
  );

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE', payload: { id } });
  }, []);

  const value = useMemo<TaskContextValue>(
    () => ({
      tasks: state.tasks,
      isLoading: state.isLoading,
      getTaskById,
      addTask,
      updateTask,
      deleteTask,
    }),
    [state.tasks, state.isLoading, getTaskById, addTask, updateTask, deleteTask],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

/**
 * Typed hook for consuming TaskContext. Throws early and clearly if used
 * outside a <TaskProvider>, instead of returning `undefined` silently.
 */
export function useTaskContext(): TaskContextValue {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}
