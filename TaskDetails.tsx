import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Flag, Edit, Trash2, Clock } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { format, formatDistanceToNow } from 'date-fns';

export function TaskDetails() {
  const { id } = useParams<{ id: string }>();
  const { getTask } = useTasks();
  const navigate = useNavigate();
  const task = id ? getTask(id) : undefined;

  if (!task) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Task not found
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          The task you're looking for doesn't exist
        </p>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tasks
        </Link>
      </div>
    );
  }

  const statusColors = {
    completed: 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400',
    'in-progress': 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400',
    pending: 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
  };

  const priorityColors = {
    high: 'text-red-600 dark:text-red-400',
    medium: 'text-amber-600 dark:text-amber-400',
    low: 'text-green-600 dark:text-green-400'
  };

  return (
    <div className="max-w-4xl mx-auto pb-24 md:pb-8">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[task.status]}`}>
                  {task.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </span>
              </div>
              <h1 className="text-3xl font-semibold text-slate-900 dark:text-white mb-3">
                {task.title}
              </h1>
            </div>
          </div>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600 dark:text-slate-400">
                Due {format(task.dueDate, 'MMMM d, yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Flag className={`w-4 h-4 ${priorityColors[task.priority]}`} />
              <span className={priorityColors[task.priority]}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600 dark:text-slate-400">
                Updated {formatDistanceToNow(task.updatedAt, { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="p-6 md:p-8">
          <h2 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">
            Description
          </h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {task.description || 'No description provided.'}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-800/50">
          <h2 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-4">
            Timeline
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-slate-600 dark:text-slate-400">
                Created on {format(task.createdAt, 'MMMM d, yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-slate-600 dark:text-slate-400">
                Last updated {format(task.updatedAt, 'MMMM d, yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-slate-600 dark:text-slate-400">
                Due by {format(task.dueDate, 'MMMM d, yyyy')}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="fixed bottom-20 md:bottom-8 left-4 right-4 md:left-auto md:right-8 flex gap-3 justify-center md:justify-end"
      >
        <Link
          to={`/edit/${task.id}`}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <Edit className="w-5 h-5" />
          <span>Edit Task</span>
        </Link>
        <Link
          to={`/delete/${task.id}`}
          className="flex items-center gap-2 px-6 py-3 bg-red-100 dark:bg-red-500/10 hover:bg-red-200 dark:hover:bg-red-500/20 text-red-700 dark:text-red-400 rounded-xl font-medium shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          <Trash2 className="w-5 h-5" />
          <span>Delete</span>
        </Link>
      </motion.div>
    </div>
  );
}
