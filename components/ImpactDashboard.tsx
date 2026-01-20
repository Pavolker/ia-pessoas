import React, { useMemo } from 'react';
import { Person, ContributionType, GeographicRegion } from '../types';

interface ImpactDashboardProps {
  people: Person[];
}

const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ people }) => {
  const stats = useMemo(() => {
    const total = people.length;
    const themeCounts: Record<string, number> = {};

    people.forEach(p => {
      p.contributionType.forEach(type => {
        themeCounts[type] = (themeCounts[type] || 0) + 1;
      });
    });

    const themesArray = Object.entries(themeCounts)
      .map(([name, count]) => ({ name, count, percent: (count / total) * 100 }))
      .sort((a, b) => b.count - a.count);

    const highResourceCount = people.filter(p =>
      p.contributionType.includes(ContributionType.INFRASTRUCTURE) ||
      p.contributionType.includes(ContributionType.ENTREPRENEURSHIP)
    ).length;

    const globalSouthCount = people.filter(p =>
      [GeographicRegion.AFRICA, GeographicRegion.LATIN_AMERICA, GeographicRegion.ASIA, GeographicRegion.MIDDLE_EAST]
        .includes(p.region)
    ).length;

    // Dados de investimento (Estimados em Bilhões USD - Fonte: IDC/Gartner/Stanford AI Index Trends)
    const investmentHistory = [
      { year: '2021', value: 96 },
      { year: '2022', value: 118 },
      { year: '2023', value: 154 },
      { year: '2024', value: 198 },
      { year: '2025', value: 242 }, // Projetado
    ];

    return {
      total,
      themesArray,
      highResourcePercent: (highResourceCount / total) * 100,
      globalSouthPercent: (globalSouthCount / total) * 100,
      topThemes: themesArray.slice(0, 3),
      bottomThemes: themesArray.slice(-3).reverse(),
      investmentHistory,
      maxInvestmentGoal: 300 // Bilhões USD (Escala do Gauge)
    };
  }, [people]);

  // Cálculo para o Gauge Chart
  const gaugePercent = (stats.investmentHistory[4].value / stats.maxInvestmentGoal) * 100;

  return (
    <div className="mb-16 space-y-10">
      {/* PRIMEIRA LINHA: Gráficos Financeiros (Gauge e Evolução) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gauge Chart: Presumed Resources 2025 */}
        <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348] flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#8013ec] to-transparent opacity-30"></div>
          <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Investimento Presumível 2025</h3>
          <div className="relative w-48 h-24 overflow-hidden">
            <svg viewBox="0 0 100 50" className="w-full h-full">
              <path
                d="M10,45 A40,40 0 0,1 90,45"
                fill="none"
                stroke="#1a1122"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M10,45 A40,40 0 0,1 90,45"
                fill="none"
                stroke="#8013ec"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(gaugePercent * 125.6) / 100} 125.6`}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center">
              <span className="text-3xl font-black text-white leading-none">${stats.investmentHistory[4].value}B</span>
              <span className="text-[10px] text-[#ad92c9] font-bold uppercase tracking-widest mt-1">USD em 2025</span>
            </div>
          </div>
          <p className="mt-6 text-[10px] text-[#ad92c9] leading-relaxed max-w-[220px]">
            Volume total de recursos aplicados em P&D e infraestrutura de IA no ano corrente.
          </p>
        </div>

        {/* Line Chart: Investment Trends 5 Years */}
        <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348] lg:col-span-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <svg width="120" height="120" viewBox="0 0 256 256" fill="currentColor"><path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V200H224A8,8,0,0,1,232,208ZM205.66,82.34l-56,56a8,8,0,0,1-11.32,0l-24-24L61.66,166.34a8,8,0,0,1-11.32-11.32l56-56a8,8,0,0,1,11.32,0l24,24,50.34-50.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
          </div>
          <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 flex items-center justify-between">
            <span>Evolução de Investimento (5 Anos)</span>
            <span className="text-[#8013ec] bg-[#8013ec]/10 px-3 py-1 rounded-full">+152% desde 2021</span>
          </h3>
          <div className="h-32 w-full relative">
            <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8013ec" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8013ec" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,100 L0,70 L100,60 L200,45 L300,30 L400,10 L400,100 Z"
                fill="url(#lineGrad)"
              />
              <path
                d="M0,70 L100,60 L200,45 L300,30 L400,10"
                fill="none"
                stroke="#8013ec"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {[0, 100, 200, 300, 400].map((x, i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={[70, 60, 45, 30, 10][i]}
                  r="4"
                  fill="white"
                  stroke="#8013ec"
                  strokeWidth="2"
                />
              ))}
            </svg>
            <div className="flex justify-between mt-4">
              {stats.investmentHistory.map((h, i) => (
                <div key={i} className="text-center">
                  <p className="text-[10px] text-white font-black">{h.year}</p>
                  <p className="text-[9px] text-[#ad92c9] font-bold">${h.value}B</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEGUNDA LINHA: KPIs de Impacto Humano */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#2a1b38] p-6 rounded-2xl border border-[#362348] relative overflow-hidden group hover:border-[#8013ec]/50 transition-colors">
          <p className="text-[#ad92c9] text-[10px] font-black uppercase tracking-widest mb-2">Representatividade Global</p>
          <p className="text-white text-3xl font-black">{stats.globalSouthPercent.toFixed(0)}%</p>
          <p className="text-[#ad92c9] text-[10px] mt-2 italic">Lideranças do Sul Global</p>
        </div>

        <div className="bg-[#2a1b38] p-6 rounded-2xl border border-[#362348] relative overflow-hidden group hover:border-[#8013ec]/50 transition-colors">
          <p className="text-[#ad92c9] text-[10px] font-black uppercase tracking-widest mb-2">Concentração de Capital</p>
          <p className="text-white text-3xl font-black">{stats.highResourcePercent.toFixed(0)}%</p>
          <p className="text-[#ad92c9] text-[10px] mt-2 italic">Foco em Infraestrutura física</p>
        </div>

        <div className="bg-[#2a1b38] p-6 rounded-2xl border border-[#362348] relative overflow-hidden group hover:border-[#8013ec]/50 transition-colors">
          <p className="text-[#ad92c9] text-[10px] font-black uppercase tracking-widest mb-2">Base de Influência</p>
          <p className="text-white text-3xl font-black">{stats.total}</p>
          <p className="text-[#ad92c9] text-[10px] mt-2 italic">Indivíduos Monitorados</p>
        </div>

        <div className="bg-[#8013ec] p-6 rounded-2xl border border-[#8013ec] relative overflow-hidden shadow-xl shadow-[#8013ec]/20">
          <p className="text-white/70 text-[10px] font-black uppercase tracking-widest mb-2">Ciclo Econômico</p>
          <p className="text-white text-xl font-black leading-tight">Expansão Acelerada</p>
          <p className="text-white/70 text-[10px] mt-2 font-bold uppercase tracking-tighter">AGI Pipeline 2025-2030</p>
        </div>
      </div>

      {/* TERCEIRA LINHA: Distribuição por Áreas e Insights Qualitativos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Theme Distribution */}
        <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <svg width="80" height="80" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm40-88a40,40,0,1,1-40-40A40,40,0,0,1,168,128Z"></path></svg>
          </div>
          <h3 className="text-white text-sm font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
            <div className="size-2 bg-[#8013ec] rounded-full"></div>
            Distribuição por Área de Atuação
          </h3>
          <div className="space-y-6">
            {stats.themesArray.slice(0, 6).map((theme) => (
              <div key={theme.name} className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-white">{theme.name}</span>
                  <span className="text-[#ad92c9]">{theme.count} pessoas</span>
                </div>
                <div className="h-1.5 w-full bg-[#1a1122] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#8013ec] to-[#ad92c9] transition-all duration-1000"
                    style={{ width: `${theme.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Intelligence Insights */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#8013ec]/10 p-8 rounded-3xl border border-[#8013ec]/20 flex-1 relative group">
            <h3 className="text-[#8013ec] text-[10px] font-black uppercase tracking-[0.4em] mb-6">Áreas de Maior Impacto (Top 3)</h3>
            <div className="grid grid-cols-1 gap-4">
              {stats.topThemes.map((t, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-[#1a1122]/50 rounded-xl border border-[#362348] hover:border-[#8013ec]/30 transition-all">
                  <span className="text-2xl font-black text-[#8013ec] opacity-40">0{i + 1}</span>
                  <div>
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-[#ad92c9] text-[10px] uppercase font-medium">Concentra {t.percent.toFixed(1)}% do talento global.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a1122] p-8 rounded-3xl border border-[#362348] flex-1">
            <h3 className="text-[#ad92c9] text-[10px] font-black uppercase tracking-[0.4em] mb-6">Campos de Oportunidade (Emergentes)</h3>
            <div className="flex flex-wrap gap-2">
              {stats.bottomThemes.map((t, i) => (
                <span key={i} className="px-4 py-2 bg-[#2a1b38] text-[#ad92c9] text-[10px] font-bold rounded-full border border-[#362348] hover:text-white transition-colors cursor-default">
                  {t.name}
                </span>
              ))}
            </div>
            <p className="mt-6 text-[10px] text-[#ad92c9] italic leading-relaxed uppercase font-medium tracking-tighter">
              *Campos com menor densidade de influenciadores sinalizam lacunas éticas ou tecnológicas que requerem curadoria imediata.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;
