import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, AlertCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTasks } from '../context/TaskContext';
import { format, isToday, isPast } from 'date-fns';

export function Dashboard() {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, inProgress, percentage };
  }, [tasks]);

  const todaysTasks = useMemo(() => {
    return tasks.filter(task => isToday(task.dueDate));
  }, [tasks]);

  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);
  }, [tasks]);

  const pieData = [
    { name: 'Completed', value: stats.completed, color: '#10b981' },
    { name: 'In Progress', value: stats.inProgress, color: '#3b82f6' },
    { name: 'Pending', value: stats.pending, color: '#f59e0b' }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 pb-24 md:pb-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white mb-2">
          Welcome back 👋
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Here's what's happening with your tasks today
        </p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div
          variants={item}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-500/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Total Tasks</p>
        </motion.div>

        <motion.div
          variants={item}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-500/10 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{stats.completed}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Completed</p>
        </motion.div>

        <motion.div
          variants={item}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-500/10 rounded-xl">
              <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pending}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Pending</p>
        </motion.div>

        <motion.div
          variants={item}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg shadow-indigo-500/30 text-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="relative w-16 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={30}
                    strokeWidth={0}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <span className="text-3xl font-bold">{stats.percentage}%</span>
          </div>
          <p className="text-sm text-indigo-100 font-medium">Completion Rate</p>
        </motion.div>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Focus */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">
                Today's Focus
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {todaysTasks.length} task{todaysTasks.length !== 1 ? 's' : ''} due today
              </p>
            </div>
            <Link
              to="/tasks"
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-1 group"
            >
              View all
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="space-y-3">
            {todaysTasks.length > 0 ? (
              todaysTasks.map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  className="block p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {task.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                        {task.description}
                      </p>
                    </div>
                    <div className={`
                      px-3 py-1 rounded-full text-xs font-medium
                      ${task.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' : ''}
                      ${task.priority === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' : ''}
                      ${task.priority === 'low' ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400' : ''}
                    `}>
                      {task.priority}
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-slate-600 dark:text-slate-400">No tasks due today</p>
                <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">You're all caught up! 🎉</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            {recentTasks.map((task, index) => (
              <div key={task.id} className="relative">
                {index !== recentTasks.length - 1 && (
                  <div className="absolute left-4 top-10 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />
                )}
                <div className="flex gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                    ${task.status === 'completed' ? 'bg-green-100 dark:bg-green-500/10' : ''}
                    ${task.status === 'in-progress' ? 'bg-blue-100 dark:bg-blue-500/10' : ''}
                    ${task.status === 'pending' ? 'bg-amber-100 dark:bg-amber-500/10' : ''}
                  `}>
                    {task.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />}
                    {task.status === 'in-progress' && <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                    {task.status === 'pending' && <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors block mb-1"
                    >
                      {task.title}
                    </Link>
                    <p className="text-xs text-slate-500 dark:text-slate-500">
                      Updated {format(task.updatedAt, 'MMM d')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
