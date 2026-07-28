import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { TaskForm } from '../components/tasks/TaskForm';
import { useTaskContext } from '../context/TaskContext';
import type { TaskFormValues } from '../types/task';

export function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const { getTaskById, updateTask } = useTaskContext();
  const navigate = useNavigate();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <div className="page-status">
        <p>That task couldn't be found.</p>
        <Navigate to="/" replace />
      </div>
    );
  }

  const initialValues: TaskFormValues = {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ?? '',
  };

  const handleSubmit = (values: TaskFormValues) => {
    updateTask(task.id, values);
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="form-page">
      <h1>Edit task</h1>
      <TaskForm
        initialValues={initialValues}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
