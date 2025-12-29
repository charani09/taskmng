import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTask: (id: string) => Task | undefined;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design System Documentation',
    description: 'Create comprehensive documentation for the new design system including components, guidelines, and best practices.',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date(2024, 11, 30),
    createdAt: new Date(2024, 11, 20),
    updatedAt: new Date(2024, 11, 28)
  },
  {
    id: '2',
    title: 'Team Standup Meeting',
    description: 'Daily sync with the development team to discuss progress and blockers.',
    priority: 'medium',
    status: 'completed',
    dueDate: new Date(2024, 11, 29),
    createdAt: new Date(2024, 11, 28),
    updatedAt: new Date(2024, 11, 29)
  },
  {
    id: '3',
    title: 'Code Review - Authentication Module',
    description: 'Review pull request for the new authentication system implementation.',
    priority: 'high',
    status: 'pending',
    dueDate: new Date(2024, 11, 29),
    createdAt: new Date(2024, 11, 27),
    updatedAt: new Date(2024, 11, 28)
  },
  {
    id: '4',
    title: 'Update Dependencies',
    description: 'Update all project dependencies to their latest stable versions.',
    priority: 'low',
    status: 'pending',
    dueDate: new Date(2025, 0, 5),
    createdAt: new Date(2024, 11, 25),
    updatedAt: new Date(2024, 11, 25)
  },
  {
    id: '5',
    title: 'Client Presentation',
    description: 'Prepare and deliver quarterly progress presentation to stakeholders.',
    priority: 'high',
    status: 'pending',
    dueDate: new Date(2024, 11, 30),
    createdAt: new Date(2024, 11, 26),
    updatedAt: new Date(2024, 11, 28)
  },
  {
    id: '6',
    title: 'Performance Optimization',
    description: 'Analyze and improve application performance metrics.',
    priority: 'medium',
    status: 'in-progress',
    dueDate: new Date(2025, 0, 2),
    createdAt: new Date(2024, 11, 22),
    updatedAt: new Date(2024, 11, 28)
  }
];

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date() }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getTask = (id: string) => {
    return tasks.find(task => task.id === id);
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, getTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
