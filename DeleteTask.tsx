import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { toast } from 'sonner';
import { format } from 'date-fns';

export function DeleteTask() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTask, deleteTask } = useTasks();
  const task = id ? getTask(id) : undefined;

  if (!task) {
    navigate('/tasks');
    return null;
  }

  const handleDelete = () => {
    deleteTask(task.id);
    toast.success('Task deleted successfully');
    navigate('/tasks');
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
      >
        {/* Header with Warning Icon */}
        <div className="p-6 bg-red-50 dark:bg-red-500/10 border-b border-red-100 dark:border-red-900/30">
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center flex-shrink-0"
            >
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </motion.div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Delete Task
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                This action cannot be undone
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-slate-700 dark:text-slate-300">
            Are you sure you want to delete this task? This will permanently remove it from your task list.
          </p>

          {/* Task Preview */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border-l-4 border-l-red-500"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                {task.description}
              </p>
            )}
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-500">
              <span>Due: {format(task.dueDate, 'MMM d, yyyy')}</span>
              <span className="capitalize">{task.priority} priority</span>
              <span className="capitalize">{task.status.replace('-', ' ')}</span>
            </div>
          </motion.div>

          {/* Warning Message */}
          <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-900/30">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-amber-900 dark:text-amber-200">
              This task will be permanently deleted. You will not be able to recover it.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex gap-3">
          <button
            onClick={handleCancel}
            className="flex-1 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <X className="w-5 h-5" />
            Cancel
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDelete}
            className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium shadow-lg shadow-red-500/30 transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            Delete Task
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
