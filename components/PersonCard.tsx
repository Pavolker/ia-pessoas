
import React from 'react';
import { Person } from '../types';

interface PersonCardProps {
  person: Person;
  onClick: (person: Person) => void;
  viewMode: 'grid' | 'list';
}

const PersonCard: React.FC<PersonCardProps> = ({ person, onClick, viewMode }) => {
  const initials = person.name.split(' ').map(n => n[0]).join('').substring(0, 2);

  if (viewMode === 'list') {
    return (
      <div 
        onClick={() => onClick(person)}
        className="group flex items-center gap-6 p-5 bg-[#2a1b38] hover:bg-[#362348] border border-[#362348] rounded-xl cursor-pointer transition-all duration-300"
      >
        <div className="size-12 rounded-lg bg-[#1a1122] border border-[#8013ec]/30 flex items-center justify-center text-[#8013ec] font-black text-sm group-hover:bg-[#8013ec] group-hover:text-white transition-all">
          {initials}
        </div>
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg leading-none mb-1">{person.name}</h3>
          <p className="text-[#ad92c9] text-xs font-medium uppercase tracking-wider">{person.role} • {person.institution}</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-[#ad92c9] text-[10px] uppercase tracking-[0.2em] font-bold">{person.region}</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => onClick(person)}
      className="group relative flex flex-col bg-[#2a1b38] border border-[#362348] rounded-2xl p-6 cursor-pointer hover:border-[#8013ec]/50 transition-all duration-300 shadow-xl min-h-[280px]"
    >
      <div className="mb-6 flex justify-between items-start">
        <div className="size-14 rounded-2xl bg-[#1a1122] flex items-center justify-center text-xl font-black text-[#8013ec] group-hover:scale-110 transition-transform">
          {initials}
        </div>
        <span className="text-[10px] font-black text-[#ad92c9] uppercase tracking-widest bg-[#1a1122] px-3 py-1 rounded-full border border-[#362348]">
          {person.region}
        </span>
      </div>
      
      <div className="flex flex-col h-full">
        <h3 className="text-white font-black text-2xl mb-1 leading-tight group-hover:text-[#ad92c9] transition-colors">{person.name}</h3>
        <p className="text-[#8013ec] text-xs font-bold uppercase tracking-wider mb-4">{person.role}</p>
        
        <p className="text-[#ad92c9] text-sm line-clamp-3 opacity-80 mb-6 leading-relaxed">
          {person.description}
        </p>

        <div className="mt-auto pt-4 border-t border-[#362348] flex items-center justify-between">
          <span className="text-[10px] text-[#ad92c9] font-bold uppercase tracking-widest">{person.institution}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-[#8013ec] opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 256 256">
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L204.69,128,138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default PersonCard;
