export default function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const isOverdue = !task.completed && new Date(task.dueDate) < new Date();
  const daysOverdue = isOverdue
    ? Math.floor((new Date() - new Date(task.dueDate)) / (1000 * 60 * 60 * 24))
    : 0;

  const priorityColors = {
    low: 'bg-green-100 text-green-700 border-green-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    high: 'bg-red-100 text-red-700 border-red-200'
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border-l-4 p-5 transition-all hover:shadow-md ${
        isOverdue ? 'border-red-500 bg-red-50/30' : task.completed ? 'border-gray-300' : 'border-indigo-500'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 pt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task._id)}
            className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1 min-w-0">
              <h3
                className={`text-lg font-semibold mb-1 ${
                  task.completed ? 'line-through text-gray-400' : 'text-gray-900'
                }`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className={`text-sm mb-3 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                  {task.description}
                </p>
              )}
            </div>
            <span
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${priorityColors[task.priority]} flex-shrink-0`}
            >
              {task.priority.toUpperCase()}
            </span>
          </div>

          <div className="space-y-1.5 text-sm">
            {task.subject && (
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-medium">Subject:</span>
                <span>{task.subject}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-600">
              <span className="font-medium">Due:</span>
              <span>{formatDate(task.dueDate)}</span>
            </div>
            {task.estimatedTime && (
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-medium">Time:</span>
                <span>{task.estimatedTime}</span>
              </div>
            )}
            {isOverdue && (
              <div className="mt-2 px-3 py-1.5 bg-red-100 border border-red-200 rounded-md">
                <p className="text-red-700 font-semibold text-sm">
                  ⚠️ Overdue by {daysOverdue} {daysOverdue === 1 ? 'day' : 'days'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium shadow-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="px-3 py-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm font-medium shadow-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

