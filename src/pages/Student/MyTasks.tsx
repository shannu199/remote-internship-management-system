
import React from 'react';
import { CheckSquare, Clock, AlertCircle, Send } from 'lucide-react';
import { TaskProgressBar } from '../../components/TaskProgressBar';
import { TASKS } from '../../data/mockData';

export const MyTasks = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">My Tasks</h1>
        <p className="text-zinc-500">Manage your workload and update your progress.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {TASKS.map((task) => (
          <div key={task.id} className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className={`mt-1 p-2 rounded-xl ${
                  task.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {task.status === 'Completed' ? <CheckSquare className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900">{task.title}</h3>
                  <p className="text-sm text-zinc-500">{task.description}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Due Date</p>
                  <p className="text-sm font-bold text-zinc-900">{task.dueDate}</p>
                </div>
                <button className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-all">
                  Update Status
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <TaskProgressBar status={task.status as any} />
              </div>
              <div className="flex justify-end">
                {task.status !== 'Completed' && (
                  <button className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:underline">
                    <Send className="w-4 h-4" />
                    Submit for Review
                  </button>
                )}
              </div>
            </div>

            {task.feedback && (
              <div className="mt-6 p-4 bg-zinc-50 rounded-2xl border border-zinc-100 flex gap-3">
                <AlertCircle className="w-5 h-5 text-zinc-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Supervisor Feedback</p>
                  <p className="text-sm text-zinc-600 italic">"{task.feedback}"</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
