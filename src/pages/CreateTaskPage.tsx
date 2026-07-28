import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { TaskForm } from '../components/tasks/TaskForm';
import { useTaskContext } from '../context/TaskContext';
import type { TaskFormValues } from '../types/task';

export function CreateTaskPage() {
  const { user } = useAuth0();
  const { addTask } = useTaskContext();
  const navigate = useNavigate();

  const handleSubmit = (values: TaskFormValues) => {
    if (!user?.sub) return;
    const created = addTask(values, user.sub);
    navigate(`/tasks/${created.id}`);
  };

  return (
    <div className="form-page">
      <h1>Create a new task</h1>
      <TaskForm submitLabel="Create task" onSubmit={handleSubmit} onCancel={() => navigate(-1)} />
    </div>
  );
}
