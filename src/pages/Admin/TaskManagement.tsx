
import React from 'react';
import { Plus, CheckCircle2, Clock, User, MessageSquare } from 'lucide-react';
import { TASKS } from '../../data/mockData';
import { TaskProgressBar } from '../../components/TaskProgressBar';

export const TaskManagement = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Task Management</h1>
          <p className="text-zinc-500">Assign and track tasks for all active interns.</p>
        </div>
        
        <button className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-bold text-sm hover:bg-zinc-800 transition-all">
          <Plus className="w-4 h-4" />
          Assign New Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {TASKS.map((task) => (
          <div key={task.id} className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <User className="w-6 h-6 text-zinc-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-zinc-900">{task.title}</h3>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${
                      task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 mb-2">{task.description}</p>
                  <div className="flex items-center gap-4 text-xs font-medium text-zinc-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" /> Assigned to: John Doe
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Due: {task.dueDate}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-64">
                <TaskProgressBar status={task.status as any} />
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all">
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button className="px-4 py-2 bg-zinc-100 text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-200 transition-all">
                  Evaluate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
