import { Link } from 'react-router-dom';
import type { Task } from '../../types/task';

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
}

const statusLabels: Record<Task['status'], string> = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
};

const priorityLabels: Record<Task['priority'], string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export function TaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <li className={`task-card task-card--${task.priority}`}>
      <div className="task-card__main">
        <Link to={`/tasks/${task.id}`} className="task-card__title">
          {task.title}
        </Link>
        <div className="task-card__meta">
          <span className={`badge badge--status-${task.status}`}>{statusLabels[task.status]}</span>
          <span className={`badge badge--priority-${task.priority}`}>
            {priorityLabels[task.priority]} priority
          </span>
          {task.dueDate && (
            <span className="task-card__due">Due {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>
      </div>
      <div className="task-card__actions">
        <Link to={`/tasks/${task.id}/edit`} className="btn btn--ghost btn--small">
          Edit
        </Link>
        <button
          type="button"
          className="btn btn--danger btn--small"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
