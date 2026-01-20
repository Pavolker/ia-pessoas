
import React from 'react';
import { 
  AgeGroup, 
  GeographicRegion, 
  ContributionType, 
  PredominantRole, 
  Filters 
} from '../types';

interface FilterBarProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, setFilters }) => {
  const handleSelect = (key: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      ageGroup: 'All',
      contributionType: 'All',
      region: 'All',
      role: 'All'
    });
  };

  const filterConfigs = [
    { label: 'Idade', key: 'ageGroup', options: Object.values(AgeGroup) },
    { label: 'Contribuição', key: 'contributionType', options: Object.values(ContributionType) },
    { label: 'Região', key: 'region', options: Object.values(GeographicRegion) },
    { label: 'Papel', key: 'role', options: Object.values(PredominantRole) },
  ];

  return (
    <div className="flex flex-col gap-4 mb-8 bg-[#2a1b38] p-6 rounded-2xl border border-[#362348] shadow-2xl">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#ad92c9]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
            </svg>
          </span>
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={filters.search}
            onChange={(e) => handleSelect('search', e.target.value)}
            className="w-full bg-[#1a1122] border-[#362348] rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-[#8013ec] focus:border-transparent placeholder-[#ad92c9]/50 transition-all"
          />
        </div>
        <button 
          onClick={clearFilters}
          className="px-6 py-3 bg-[#362348] hover:bg-red-900/30 text-white rounded-xl font-bold transition-all"
        >
          Limpar Filtros
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filterConfigs.map((cfg) => (
          <div key={cfg.key} className="flex flex-col gap-1.5">
            <label className="text-[#ad92c9] text-xs font-bold uppercase tracking-widest pl-1">{cfg.label}</label>
            <select
              value={filters[cfg.key as keyof Filters]}
              onChange={(e) => handleSelect(cfg.key as keyof Filters, e.target.value)}
              className="bg-[#1a1122] border-[#362348] rounded-xl text-white text-sm focus:ring-2 focus:ring-[#8013ec] focus:border-transparent py-2.5 transition-all cursor-pointer"
            >
              <option value="All">Todos</option>
              {cfg.options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
