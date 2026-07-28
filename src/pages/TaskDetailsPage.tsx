import { Navigate, useParams } from 'react-router-dom';
import { TaskDetails } from '../components/tasks/TaskDetails';
import { useTaskContext } from '../context/TaskContext';

export function TaskDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { getTaskById, deleteTask } = useTaskContext();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <div className="page-status">
        <p>That task couldn't be found.</p>
        <Navigate to="/" replace />
      </div>
    );
  }

  return <TaskDetails task={task} onDelete={deleteTask} />;
}
