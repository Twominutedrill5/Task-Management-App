import { useMemo, useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { defaultTaskFilters, type Task, type TaskFilters } from '../types/task';

interface UseTasksResult {
  tasks: Task[];
  allTasks: Task[];
  isLoading: boolean;
  filters: TaskFilters;
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters>>;
  taskCounts: { all: number; todo: number; inProgress: number; done: number };
}

/**
 * Reads tasks for the current user from TaskContext and applies the
 * dashboard's search/status/priority filters. Filtering logic lives here
 * (not in the component) so the component stays focused on rendering.
 */
export function useTasks(ownerId: string | undefined): UseTasksResult {
  const { tasks, isLoading } = useTaskContext();
  const [filters, setFilters] = useState<TaskFilters>(defaultTaskFilters);

  const ownedTasks = useMemo(
    () => (ownerId ? tasks.filter((task) => task.ownerId === ownerId) : []),
    [tasks, ownerId],
  );

  const filteredTasks = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return ownedTasks.filter((task) => {
      const matchesStatus = filters.status === 'all' || task.status === filters.status;
      const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
      const matchesQuery =
        query.length === 0 ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      return matchesStatus && matchesPriority && matchesQuery;
    });
  }, [ownedTasks, filters]);

  const taskCounts = useMemo(
    () => ({
      all: ownedTasks.length,
      todo: ownedTasks.filter((t) => t.status === 'todo').length,
      inProgress: ownedTasks.filter((t) => t.status === 'in-progress').length,
      done: ownedTasks.filter((t) => t.status === 'done').length,
    }),
    [ownedTasks],
  );

  return {
    tasks: filteredTasks,
    allTasks: ownedTasks,
    isLoading,
    filters,
    setFilters,
    taskCounts,
  };
}
