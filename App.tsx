import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { TaskProvider } from './context/TaskContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ViewTasks } from './components/ViewTasks';
import { CreateTask } from './components/CreateTask';
import { TaskDetails } from './components/TaskDetails';
import { EditTask } from './components/EditTask';
import { DeleteTask } from './components/DeleteTask';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TaskProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<ViewTasks />} />
              <Route path="/create" element={<CreateTask />} />
              <Route path="/tasks/:id" element={<TaskDetails />} />
              <Route path="/edit/:id" element={<EditTask />} />
              <Route path="/delete/:id" element={<DeleteTask />} />
            </Routes>
          </Layout>
          <Toaster
            position="top-right"
            toastOptions={{
              classNames: {
                toast: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
                title: 'text-slate-900 dark:text-white',
                description: 'text-slate-600 dark:text-slate-400',
                actionButton: 'bg-indigo-600 text-white',
                cancelButton: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
                closeButton: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
              },
            }}
          />
        </BrowserRouter>
      </TaskProvider>
    </ThemeProvider>
  );
}
