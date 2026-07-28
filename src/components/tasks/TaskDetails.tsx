import { Link, useNavigate } from 'react-router-dom';
import type { Task } from '../../types/task';

interface TaskDetailsProps {
  task: Task;
  onDelete: (id: string) => void;
}

export function TaskDetails({ task, onDelete }: TaskDetailsProps) {
  const navigate = useNavigate();

  const handleDelete = () => {
    onDelete(task.id);
    navigate('/');
  };

  return (
    <article className="task-details">
      <div className="task-details__header">
        <h1>{task.title}</h1>
        <div className="task-details__badges">
          <span className={`badge badge--status-${task.status}`}>{task.status}</span>
          <span className={`badge badge--priority-${task.priority}`}>{task.priority} priority</span>
        </div>
      </div>

      <p className="task-details__description">
        {task.description || <em>No description provided.</em>}
      </p>

      <dl className="task-details__meta">
        <div>
          <dt>Due date</dt>
          <dd>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'None'}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{new Date(task.createdAt).toLocaleString()}</dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>{new Date(task.updatedAt).toLocaleString()}</dd>
        </div>
      </dl>

      <div className="task-details__actions">
        <Link to={`/tasks/${task.id}/edit`} className="btn btn--primary">
          Edit task
        </Link>
        <button type="button" className="btn btn--danger" onClick={handleDelete}>
          Delete task
        </button>
        <Link to="/" className="btn btn--ghost">
          Back to dashboard
        </Link>
      </div>
    </article>
  );
}
