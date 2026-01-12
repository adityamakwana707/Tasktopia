import { useState, useEffect } from 'react';
import { tasks as taskApi } from '../utils/api';
import TaskList from './TaskList';
import EditModal from './EditModal';
import CreateTaskModal from './CreateTaskModal';
import Navbar from './Navbar';

export default function Dashboard() {
  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await taskApi.getAll();
      setTaskList(data);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await taskApi.create(taskData);
      setTaskList([newTask, ...taskList]);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to create task');
      throw err;
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      const task = taskList.find((t) => t._id === taskId);
      const updatedTask = await taskApi.update(taskId, {
        ...task,
        completed: !task.completed
      });
      setTaskList(taskList.map((t) => (t._id === taskId ? updatedTask : t)));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update task');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleSaveEdit = async (taskData) => {
    try {
      const updatedTask = await taskApi.update(editingTask._id, taskData);
      setTaskList(taskList.map((t) => (t._id === editingTask._id ? updatedTask : t)));
      setEditingTask(null);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update task');
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskApi.delete(taskId);
      setTaskList(taskList.filter((t) => t._id !== taskId));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to delete task');
    }
  };


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your assignments and deadlines</p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md flex items-center gap-2"
          >
            <span>+</span>
            <span>New Task</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded mb-6 shadow-sm">
            <p className="font-medium">{error}</p>
          </div>
        )}

        <section>
          {loading ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-4"></div>
              <p className="text-gray-500 font-medium">Loading your tasks...</p>
            </div>
          ) : (
            <TaskList
              tasks={taskList}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </section>

        <CreateTaskModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSave={handleCreateTask}
        />

        {editingTask && (
          <EditModal
            task={editingTask}
            onClose={() => setEditingTask(null)}
            onSave={handleSaveEdit}
          />
        )}
      </main>
    </div>
  );
}

