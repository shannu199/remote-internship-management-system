
import React from 'react';
import { 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Clock,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { ANALYTICS_DATA, APPLICATIONS } from '../../data/mockData';

export const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Employer Dashboard</h1>
        <p className="text-zinc-500">Monitor your internship programs and student performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Applicants" 
          value={124} 
          icon={Users} 
          trend={{ value: '12%', isPositive: true }}
        />
        <StatCard 
          label="Active Interns" 
          value={18} 
          icon={Briefcase} 
          trend={{ value: '4%', isPositive: true }}
        />
        <StatCard 
          label="Tasks Completed" 
          value={85} 
          icon={CheckCircle2} 
          trend={{ value: '25%', isPositive: true }}
        />
        <StatCard 
          label="Avg. Evaluation" 
          value="4.8/5" 
          icon={TrendingUp} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-zinc-900">Application Trends</h3>
            <button className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              View Report <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="applications" stroke="#10b981" fillOpacity={1} fill="url(#colorApps)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <h3 className="font-bold text-zinc-900 mb-6">Recent Applicants</h3>
          <div className="space-y-4">
            {APPLICATIONS.map((app) => (
              <div key={app.id} className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-600">
                    {app.studentName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{app.studentName}</p>
                    <p className="text-xs text-zinc-500">{app.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {app.status}
                  </span>
                  <p className="text-[10px] text-zinc-400 mt-1">{app.appliedDate}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors">
            View All Applicants
          </button>
        </div>
      </div>
    </div>
  );
};
