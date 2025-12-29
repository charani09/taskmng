import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Flag, Eye, Edit, Trash2 } from 'lucide-react';
import { Task } from '../context/TaskContext';
import { format, isPast, isToday } from 'date-fns';

interface TaskCardProps {
  task: Task;
  index: number;
}

export function TaskCard({ task, index }: TaskCardProps) {
  const isOverdue = isPast(task.dueDate) && task.status !== 'completed';
  const isDueToday = isToday(task.dueDate);

  const priorityColors = {
    high: 'border-l-red-500 dark:border-l-red-400',
    medium: 'border-l-amber-500 dark:border-l-amber-400',
    low: 'border-l-green-500 dark:border-l-green-400'
  };

  const statusColors = {
    completed: 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400',
    'in-progress': 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400',
    pending: 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4 }}
      className={`group bg-white dark:bg-slate-900 rounded-2xl p-6 border-l-4 ${priorityColors[task.priority]} border-t border-r border-b border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2 flex-1">
          {task.title}
        </h3>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ml-2 ${statusColors[task.status]}`}>
          {task.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
        {task.description}
      </p>

      {/* Meta Info */}
      <div className="flex items-center gap-4 text-sm mb-4">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span className={`${
            isOverdue 
              ? 'text-red-600 dark:text-red-400 font-medium' 
              : isDueToday
              ? 'text-indigo-600 dark:text-indigo-400 font-medium'
              : 'text-slate-600 dark:text-slate-400'
          }`}>
            {format(task.dueDate, 'MMM d')}
            {isOverdue && ' (Overdue)'}
            {isDueToday && ' (Today)'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Flag className="w-4 h-4 text-slate-400" />
          <span className="text-slate-600 dark:text-slate-400 capitalize">
            {task.priority}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Link
          to={`/tasks/${task.id}`}
          className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 transition-colors"
        >
          <Eye className="w-4 h-4" />
          View
        </Link>
        <Link
          to={`/edit/${task.id}`}
          className="flex-1 px-3 py-2 bg-indigo-100 dark:bg-indigo-500/10 hover:bg-indigo-200 dark:hover:bg-indigo-500/20 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400 flex items-center justify-center gap-2 transition-colors"
        >
          <Edit className="w-4 h-4" />
          Edit
        </Link>
        <Link
          to={`/delete/${task.id}`}
          className="px-3 py-2 bg-red-100 dark:bg-red-500/10 hover:bg-red-200 dark:hover:bg-red-500/20 rounded-lg text-sm font-medium text-red-700 dark:text-red-400 flex items-center justify-center gap-2 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
