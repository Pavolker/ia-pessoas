import React, { useMemo } from 'react';
import { Person, ContributionType } from '../types';
import { 
  analyzePredictiveTrends, 
  generateFutureProjections, 
  identifyKeyTransitions,
  PredictiveInsights,
  FutureProjection
} from '../services/predictiveService';
import { TrendingUp, TrendingDown, Users, Globe, AlertTriangle, Lightbulb, Calendar } from 'lucide-react';

interface ForecastDashboardProps {
  people: Person[];
}

const ForecastDashboard: React.FC<ForecastDashboardProps> = ({ people }) => {
  const insights = useMemo(() => analyzePredictiveTrends(people), [people]);
  const projections = useMemo(() => generateFutureProjections(people), [people]);
  const transitions = useMemo(() => identifyKeyTransitions(people), [people]);

  const StatCard = ({ 
    title, 
    value, 
    subtitle, 
    icon: Icon, 
    color = 'purple',
    trend 
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: any;
    color?: string;
    trend?: 'up' | 'down' | 'neutral';
  }) => {
    const colorClasses = {
      purple: 'bg-[#8013ec] border-[#8013ec]',
      green: 'bg-green-500 border-green-500',
      yellow: 'bg-yellow-500 border-yellow-500',
      red: 'bg-red-500 border-red-500'
    };

    return (
      <div className="bg-[#2a1b38] p-6 rounded-2xl border border-[#362348] relative overflow-hidden group hover:border-[#8013ec]/50 transition-colors">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorClasses[color as keyof typeof colorClasses]}/20 border ${colorClasses[color as keyof typeof colorClasses]}/30`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          {trend && (
            <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-yellow-400'}`}>
              {trend === 'up' ? <TrendingUp size={16} /> : trend === 'down' ? <TrendingDown size={16} /> : <Calendar size={16} />}
              <span className="text-xs font-bold uppercase">{trend === 'up' ? '+15%' : trend === 'down' ? '-8%' : '±0%'}</span>
            </div>
          )}
        </div>
        <h3 className="text-white text-2xl font-black mb-1">{value}</h3>
        <p className="text-[#ad92c9] text-sm font-bold uppercase tracking-wider mb-2">{title}</p>
        {subtitle && <p className="text-[#ad92c9] text-xs italic">{subtitle}</p>}
      </div>
    );
  };

  const PersonChip = ({ person, variant = 'rising' }: { person: Person; variant?: 'rising' | 'declining' }) => (
    <div className={`flex items-center gap-3 p-3 rounded-xl border ${
      variant === 'rising' 
        ? 'bg-green-500/10 border-green-500/30 hover:border-green-500/50' 
        : 'bg-red-500/10 border-red-500/30 hover:border-red-500/50'
    } transition-colors cursor-pointer`}>
      <div className={`w-3 h-3 rounded-full ${
        variant === 'rising' ? 'bg-green-500' : 'bg-red-500'
      }`}></div>
      <div className="flex-1">
        <p className="text-white font-bold text-sm truncate">{person.name}</p>
        <p className="text-[#ad92c9] text-xs truncate">{person.institution}</p>
      </div>
      <div className="text-right">
        <p className={`text-xs font-black ${
          variant === 'rising' ? 'text-green-400' : 'text-red-400'
        }`}>
          {variant === 'rising' ? 'ASCENSÃO' : 'DECADÊNCIA'}
        </p>
        <p className="text-[#ad92c9] text-xs">
          {person.contributionType.slice(0, 1).map(t => t.toString()).join(', ')}
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-10 mb-16">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#8013ec]/20 border border-[#8013ec]/30 rounded-full mb-6">
          <Calendar className="w-5 h-5 text-[#8013ec]" />
          <span className="text-[#8013ec] font-black uppercase tracking-widest text-sm">Projeção 2026-2030</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
          Futuro da <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8013ec] to-[#ad92c9]">Inteligência Artificial</span>
        </h2>
        <p className="text-xl text-[#ad92c9] max-w-3xl mx-auto leading-relaxed">
          Análise preditiva baseada em dados atuais dos 100 principais influenciadores da IA
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Trajetória Geral"
          value={`${insights.overallTrajectory.confidence}% CERTO`}
          subtitle={`Crescimento projetado: ${(insights.overallTrajectory.projectedValue - people.length).toFixed(0)} novos influenciadores`}
          icon={TrendingUp}
          color="green"
          trend="up"
        />
        
        <StatCard
          title="Estrelas em Ascensão"
          value={insights.risingStars.length}
          subtitle="Influenciadores com alto potencial de crescimento"
          icon={Users}
          color="purple"
        />
        
        <StatCard
          title="Riscos Identificados"
          value={insights.riskFactors.length}
          subtitle="Fatores que podem impactar negativamente"
          icon={AlertTriangle}
          color="yellow"
        />
        
        <StatCard
          title="Oportunidades"
          value={insights.opportunityAreas.length}
          subtitle="Áreas com potencial de expansão significativa"
          icon={Lightbulb}
          color="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Rising Stars Section */}
        <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348]">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-green-500/20 rounded-xl border border-green-500/30">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-white text-xl font-black uppercase tracking-tight">Estrelas em Ascensão (2026-2030)</h3>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
            {insights.risingStars.slice(0, 8).map((person, index) => (
              <PersonChip key={person.id} person={person} variant="rising" />
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <p className="text-green-400 text-sm font-bold uppercase tracking-wider mb-2">Padrão Comum:</p>
            <p className="text-[#ad92c9] text-xs">
              Líderes jovens (média de {Math.round(insights.risingStars.reduce((sum, p) => sum + (p.age || 0), 0) / insights.risingStars.length)} anos) 
              em startups de IA, focados em ética e aplicações sociais
            </p>
          </div>
        </div>

        {/* Declining Influence Section */}
        <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348]">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-red-500/20 rounded-xl border border-red-500/30">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-white text-xl font-black uppercase tracking-tight">Influência em Declínio</h3>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
            {insights.decliningInfluence.slice(0, 8).map((person, index) => (
              <PersonChip key={person.id} person={person} variant="declining" />
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-red-400 text-sm font-bold uppercase tracking-wider mb-2">Motivos Comuns:</p>
            <p className="text-[#ad92c9] text-xs">
              Líderes mais velhos em organizações tradicionais, com menor adaptação a paradigmas emergentes
            </p>
          </div>
        </div>
      </div>

      {/* Cluster Analysis */}
      <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348]">
        <h3 className="text-white text-2xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
          <Globe className="w-7 h-7 text-[#8013ec]" />
          Clusters Emergentes e Taxas de Crescimento
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.emergingClusters.map((cluster, index) => (
            <div key={index} className="bg-[#1a1122]/50 p-6 rounded-2xl border border-[#362348] hover:border-[#8013ec]/30 transition-all">
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-white font-bold text-lg leading-tight">{cluster.contributionType}</h4>
                <span className="px-3 py-1 bg-[#8013ec]/20 text-[#8013ec] text-xs font-black rounded-full">
                  +{(cluster.growthRate * 100).toFixed(0)}%
                </span>
              </div>
              <p className="text-[#ad92c9] text-sm mb-4">
                Taxa de crescimento projetada para 2030
              </p>
              <div className="space-y-2">
                <p className="text-[#ad92c9] text-xs uppercase font-bold tracking-wider">Principais Players:</p>
                {cluster.keyPlayers.slice(0, 2).map(player => (
                  <div key={player.id} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#8013ec] rounded-full"></div>
                    <span className="text-white text-xs truncate">{player.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transitions and Shifts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Paradigm Shifts */}
        <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-6 rounded-2xl border border-purple-500/30">
          <h4 className="text-purple-400 text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <Lightbulb size={16} />
            Mudanças de Paradigma
          </h4>
          <ul className="space-y-3">
            {transitions.paradigmShifts.map((shift, index) => (
              <li key={index} className="text-[#ad92c9] text-sm leading-relaxed flex items-start gap-2">
                <span className="text-purple-400 mt-1">•</span>
                {shift}
              </li>
            ))}
          </ul>
        </div>

        {/* Leadership Changes */}
        <div className="bg-gradient-to-br from-green-900/20 to-teal-900/20 p-6 rounded-2xl border border-green-500/30">
          <h4 className="text-green-400 text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <Users size={16} />
            Mudanças de Liderança
          </h4>
          <ul className="space-y-3">
            {transitions.leadershipChanges.map((change, index) => (
              <li key={index} className="text-[#ad92c9] text-sm leading-relaxed flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                {change}
              </li>
            ))}
          </ul>
        </div>

        {/* Technological Convergence */}
        <div className="bg-gradient-to-br from-orange-900/20 to-red-900/20 p-6 rounded-2xl border border-orange-500/30">
          <h4 className="text-orange-400 text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <Globe size={16} />
            Convergência Tecnológica
          </h4>
          <ul className="space-y-3">
            {transitions.technologicalConvergence.map((convergence, index) => (
              <li key={index} className="text-[#ad92c9] text-sm leading-relaxed flex items-start gap-2">
                <span className="text-orange-400 mt-1">•</span>
                {convergence}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Risk Factors and Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Factors */}
        <div className="bg-red-900/10 p-6 rounded-2xl border border-red-500/20">
          <h4 className="text-red-400 text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
            <AlertTriangle size={20} />
            Principais Riscos Identificados
          </h4>
          <ul className="space-y-3">
            {insights.riskFactors.map((risk, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[#ad92c9] text-sm">{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunity Areas */}
        <div className="bg-green-900/10 p-6 rounded-2xl border border-green-500/20">
          <h4 className="text-green-400 text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
            <Lightbulb size={20} />
            Áreas de Oportunidade
          </h4>
          <ul className="space-y-3">
            {insights.opportunityAreas.map((opportunity, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[#ad92c9] text-sm">{opportunity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Future Projections Timeline */}
      <div className="bg-[#2a1b38]/50 p-8 rounded-3xl border border-[#362348]">
        <h3 className="text-white text-2xl font-black uppercase tracking-tight mb-8 text-center">
          Projeção Quantitativa 2026-2030
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#362348]">
                <th className="text-left py-4 px-4 text-[#ad92c9] font-bold uppercase tracking-wider text-sm">Ano</th>
                <th className="text-left py-4 px-4 text-[#ad92c9] font-bold uppercase tracking-wider text-sm">Total Influenciadores</th>
                <th className="text-left py-4 px-4 text-[#ad92c9] font-bold uppercase tracking-wider text-sm">Temas Dominantes</th>
                <th className="text-left py-4 px-4 text-[#ad92c9] font-bold uppercase tracking-wider text-sm">Crescimento</th>
              </tr>
            </thead>
            <tbody>
              {projections.map((projection, index) => (
                <tr key={index} className="border-b border-[#362348]/50 hover:bg-[#8013ec]/5 transition-colors">
                  <td className="py-4 px-4">
                    <span className="text-white font-black text-lg">{projection.year}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-[#8013ec] font-bold text-xl">{projection.totalInfluencers}</span>
                    <span className="text-[#ad92c9] text-sm block">(+{(projection.totalInfluencers - people.length)} novos)</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-2">
                      {projection.dominantThemes.slice(0, 2).map((theme, themeIndex) => (
                        <span key={themeIndex} className="px-3 py-1 bg-[#8013ec]/20 text-[#8013ec] text-xs font-bold rounded-full">
                          {theme}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-bold">
                        +{Math.round(((projection.totalInfluencers - people.length) / people.length) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ForecastDashboard;