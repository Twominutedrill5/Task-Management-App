import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import { useTaskContext } from '../../context/TaskContext';
import { useTasks } from '../../hooks/useTasks';
import type { TaskFilters, TaskPriority, TaskStatus } from '../../types/task';
import { TaskList } from './TaskList';

export function TaskDashboard() {
  const { user } = useAuth0();
  const { deleteTask } = useTaskContext();
  const { tasks, isLoading, filters, setFilters, taskCounts } = useTasks(user?.sub);

  const updateFilter = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <h1>Your tasks</h1>
          <p className="dashboard__subtitle">
            {taskCounts.all} total · {taskCounts.todo} to do · {taskCounts.inProgress} in progress ·{' '}
            {taskCounts.done} done
          </p>
        </div>
        <Link to="/tasks/new" className="btn btn--primary">
          + New task
        </Link>
      </div>

      <div className="dashboard__filters">
        <input
          type="search"
          placeholder="Search tasks…"
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          aria-label="Search tasks"
        />
        <select
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value as TaskStatus | 'all')}
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={filters.priority}
          onChange={(e) => updateFilter('priority', e.target.value as TaskPriority | 'all')}
          aria-label="Filter by priority"
        >
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {isLoading ? (
        <div className="page-status">Loading tasks…</div>
      ) : (
        <TaskList tasks={tasks} onDelete={deleteTask} />
      )}
    </div>
  );
}
