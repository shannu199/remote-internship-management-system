
import React from 'react';
import { 
  CheckSquare, 
  Clock, 
  Star,
  MessageSquare,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import { TaskProgressBar } from '../../components/TaskProgressBar';
import { TASKS } from '../../data/mockData';

export const StudentDashboard = () => {
  const completedTasks = TASKS.filter(t => t.status === 'Completed').length;
  const pendingTasks = TASKS.filter(t => t.status !== 'Completed').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Student Dashboard</h1>
        <p className="text-zinc-500">Track your progress and manage your assigned tasks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Tasks Completed" 
          value={completedTasks} 
          icon={CheckSquare} 
        />
        <StatCard 
          label="Pending Tasks" 
          value={pendingTasks} 
          icon={Clock} 
        />
        <StatCard 
          label="Avg. Score" 
          value="85%" 
          icon={Star} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-6">Current Tasks</h3>
            <div className="space-y-4">
              {TASKS.map((task) => (
                <div key={task.id} className="p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-zinc-900">{task.title}</h4>
                      <p className="text-sm text-zinc-500 mt-1">{task.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <Calendar className="w-3 h-3" />
                      Due: {task.dueDate}
                    </div>
                  </div>
                  
                  <TaskProgressBar status={task.status as any} className="mb-4" />
                  
                  {task.status === 'Completed' && task.score && (
                    <div className="mt-4 pt-4 border-t border-zinc-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Score:</span>
                        <span className="text-sm font-bold text-emerald-600">{task.score}/100</span>
                      </div>
                      <button className="text-xs font-bold text-zinc-900 flex items-center gap-1 hover:underline">
                        View Feedback <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-600 p-6 rounded-2xl text-white shadow-lg shadow-emerald-600/20">
            <h3 className="font-bold mb-2">Weekly Report</h3>
            <p className="text-emerald-100 text-sm mb-6">Submit your progress report for this week to your supervisor.</p>
            <button className="w-full bg-white text-emerald-600 py-3 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors">
              Submit Report
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-4">Recent Feedback</h3>
            <div className="space-y-4">
              {TASKS.filter(t => t.feedback).map(task => (
                <div key={task.id} className="flex gap-3">
                  <div className="mt-1">
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">{task.title}</p>
                    <p className="text-sm text-zinc-600 italic">"{task.feedback}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
