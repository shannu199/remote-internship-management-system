
import React from 'react';
import { Briefcase, MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface InternshipCardProps {
  key?: string;
  internship: {
    id: string;
    title: string;
    company: string;
    location: string;
    duration: string;
    stipend: string;
    description: string;
    requirements: string[];
    postedDate: string;
  };
  onApply?: (id: string) => void;
  isApplied?: boolean;
}

export const InternshipCard = ({ internship, onApply, isApplied }: InternshipCardProps) => {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900">{internship.title}</h3>
          <p className="text-emerald-600 font-medium">{internship.company}</p>
        </div>
        <div className="px-3 py-1 bg-zinc-50 border border-zinc-100 rounded-full text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
          {internship.postedDate}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <MapPin className="w-4 h-4" />
          {internship.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Clock className="w-4 h-4" />
          {internship.duration}
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <DollarSign className="w-4 h-4" />
          {internship.stipend}
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Briefcase className="w-4 h-4" />
          Remote
        </div>
      </div>

      <p className="text-sm text-zinc-600 line-clamp-2 mb-6">
        {internship.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {internship.requirements.map((req) => (
          <span key={req} className="px-2 py-1 bg-zinc-100 text-zinc-600 text-[11px] font-medium rounded-md">
            {req}
          </span>
        ))}
      </div>

      <button
        onClick={() => onApply?.(internship.id)}
        disabled={isApplied}
        className={cn(
          "w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all",
          isApplied 
            ? "bg-zinc-100 text-zinc-400 cursor-not-allowed" 
            : "bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.98]"
        )}
      >
        {isApplied ? 'Already Applied' : 'Apply Now'}
        {!isApplied && <ArrowRight className="w-4 h-4" />}
      </button>
    </div>
  );
};
