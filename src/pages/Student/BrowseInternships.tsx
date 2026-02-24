
import React from 'react';
import { Search, Filter } from 'lucide-react';
import { InternshipCard } from '../../components/InternshipCard';
import { INTERNSHIPS } from '../../data/mockData';

export const BrowseInternships = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Browse Internships</h1>
          <p className="text-zinc-500">Find your perfect remote internship opportunity.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search roles, companies..."
              className="pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <button className="p-2 bg-white border border-zinc-200 rounded-xl text-zinc-500 hover:bg-zinc-50 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {INTERNSHIPS.map((internship) => (
          <InternshipCard 
            key={internship.id} 
            internship={internship} 
            onApply={(id) => console.log('Applied to', id)}
          />
        ))}
      </div>
    </div>
  );
};
