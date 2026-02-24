
import React from 'react';
import { Plus, Briefcase, MapPin, Clock, DollarSign } from 'lucide-react';

export const PostInternship = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Post New Internship</h1>
        <p className="text-zinc-500">Fill in the details to attract the best talent for your project.</p>
      </div>

      <form className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Internship Title</label>
            <input 
              type="text" 
              placeholder="e.g. Frontend Developer Intern"
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Duration</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <select className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 appearance-none transition-all">
                <option>3 Months</option>
                <option>6 Months</option>
                <option>1 Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Stipend</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="e.g. $500/month"
                className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Description</label>
            <textarea 
              rows={4}
              placeholder="Describe the role and responsibilities..."
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Requirements (Comma separated)</label>
            <input 
              type="text" 
              placeholder="e.g. React, Tailwind, TypeScript"
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-100 flex justify-end gap-4">
          <button type="button" className="px-6 py-3 rounded-xl font-bold text-sm text-zinc-500 hover:bg-zinc-100 transition-all">
            Save as Draft
          </button>
          <button type="submit" className="px-8 py-3 bg-zinc-900 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-zinc-800 active:scale-[0.98] transition-all">
            <Plus className="w-4 h-4" />
            Publish Internship
          </button>
        </div>
      </form>
    </div>
  );
};
