
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  CheckSquare, 
  BarChart3, 
  LogOut,
  Search,
  ClipboardList,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/post-internship', icon: Briefcase, label: 'Post Internship' },
    { to: '/admin/applicants', icon: Users, label: 'Applicants' },
    { to: '/admin/tasks', icon: CheckSquare, label: 'Task Management' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' },
  ];

  const studentLinks = [
    { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/student/browse', icon: Search, label: 'Browse Internships' },
    { to: '/student/tasks', icon: ClipboardList, label: 'My Tasks' },
    { to: '/student/feedback', icon: MessageSquare, label: 'Feedback' },
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  return (
    <div className="flex flex-col h-screen w-64 bg-zinc-900 text-zinc-100 border-r border-zinc-800">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight text-emerald-500">
          InternHub
        </h1>
        <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-semibold">
          {isAdmin ? 'Employer Portal' : 'Student Portal'}
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-500" 
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              )
            }
          >
            <link.icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};
