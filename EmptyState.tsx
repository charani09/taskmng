import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionLink?: string;
}

export function EmptyState({ title, description, actionLabel, onAction, actionLink }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-500/10 dark:to-purple-500/10 flex items-center justify-center mb-6">
        <Inbox className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
        {title}
      </h3>
      
      <p className="text-slate-600 dark:text-slate-400 text-center max-w-md mb-6">
        {description}
      </p>

      {actionLabel && (onAction || actionLink) && (
        onAction ? (
          <button
            onClick={onAction}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95"
          >
            {actionLabel}
          </button>
        ) : actionLink ? (
          <Link
            to={actionLink}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95 inline-block"
          >
            {actionLabel}
          </Link>
        ) : null
      )}
    </motion.div>
  );
}
