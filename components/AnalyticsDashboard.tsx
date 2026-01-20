
import React, { useMemo } from 'react';
import { Person } from '../types';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { Brain, Globe, Scale, Zap, Briefcase, Building, Layers, Eye } from 'lucide-react';

interface AnalyticsDashboardProps {
    people: Person[];
}

const COLORS = ['#8013ec', '#ad92c9', '#2a1b38', '#4c1d95', '#c084fc', '#e9d5ff', '#6b21a8'];
const ETHICS_COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6366f1']; // Green, Yellow, Red, Indigo

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ people }) => {

    const aggregations = useMemo(() => {
        const agg = {
            ageGroup: {} as Record<string, number>,
            primarySector: {} as Record<string, number>,
            organizationNature: {} as Record<string, number>,
            aiArea: {} as Record<string, number>,
            techParadigm: {} as Record<string, number>,
            actionLayer: {} as Record<string, number>,
            aiGeneration: {} as Record<string, number>,
            impactScale: {} as Record<string, number>,
            businessModel: {} as Record<string, number>,
            ethicalApproach: {} as Record<string, number>,
            democratizationFocus: {} as Record<string, number>,
            background: {} as Record<string, number>,
            controversyLevel: {} as Record<string, number>,
            innovationType: {} as Record<string, number>,
        };

        people.forEach(p => {
            // Helper to increment
            const inc = (key: keyof typeof agg, val?: string) => {
                if (!val) return;
                agg[key][val] = (agg[key][val] || 0) + 1;
            };

            inc('ageGroup', p.ageGroup); // Using the enum value
            inc('primarySector', p.primarySector);
            inc('organizationNature', p.organizationNature);
            inc('aiArea', p.aiArea);
            inc('techParadigm', p.techParadigm);
            inc('actionLayer', p.actionLayer);
            inc('aiGeneration', p.aiGeneration);
            inc('impactScale', p.impactScale);
            inc('businessModel', p.businessModel);
            inc('ethicalApproach', p.ethicalApproach);
            inc('democratizationFocus', p.democratizationFocus);
            inc('background', p.background);
            inc('controversyLevel', p.controversyLevel);
            inc('innovationType', p.innovationType);
        });

        return agg;
    }, [people]);

    // Helper to format for Recharts
    const formatData = (record: Record<string, number>) => {
        return Object.entries(record)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value); // Sort desc
    };

    const ChartCard = ({ title, icon: Icon, children, className = "" }: any) => (
        <div className={`bg-[#2a1d38] border border-[#362348] rounded-2xl p-6 flex flex-col ${className}`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#8013ec]/10 rounded-lg">
                    <Icon className="w-5 h-5 text-[#8013ec]" />
                </div>
                <h3 className="text-white font-bold text-lg uppercase tracking-tight">{title}</h3>
            </div>
            <div className="flex-1 w-full min-h-[250px] flex items-center justify-center">
                {children}
            </div>
        </div>
    );

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#1a1122] border border-[#362348] p-3 rounded-lg shadow-xl">
                    <p className="text-white font-bold text-sm mb-1">{label || payload[0].name}</p>
                    <p className="text-[#ad92c9] text-xs">
                        {payload[0].value} Pessoas ({((payload[0].value / people.length) * 100).toFixed(0)}%)
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">

            {/* 1. Paradigma Tecnológico (Pie) */}
            <ChartCard title="Paradigma Tecnológico" icon={Layers}>
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={formatData(aggregations.techParadigm)}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {formatData(aggregations.techParadigm).map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 2. Natureza da Organização (Bar) */}
            <ChartCard title="Ecossistema Organizacional" icon={Building} className="lg:col-span-2">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={formatData(aggregations.organizationNature)} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#362348" horizontal={false} />
                        <XAxis type="number" stroke="#ad92c9" fontSize={12} />
                        <YAxis type="category" dataKey="name" stroke="#white" width={120} fontSize={11} tick={{ fill: '#eccafa' }} />
                        <Tooltip cursor={{ fill: '#ffffff10' }} content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#8013ec" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 3. Área de IA (Bar) */}
            <ChartCard title="Áreas de Foco em IA" icon={Brain} className="lg:col-span-3">
                <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={formatData(aggregations.aiArea)}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#362348" />
                        <XAxis dataKey="name" stroke="#ad92c9" fontSize={11} interval={0} angle={-15} textAnchor="end" height={60} />
                        <YAxis stroke="#ad92c9" fontSize={12} />
                        <Tooltip cursor={{ fill: '#ffffff10' }} content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#ad92c9" radius={[4, 4, 0, 0]}>
                            {formatData(aggregations.aiArea).map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 4. Abordagem Ética (Pie) */}
            <ChartCard title="Postura Ética" icon={Scale}>
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={formatData(aggregations.ethicalApproach)}
                            cx="50%"
                            cy="50%"
                            innerRadius={0}
                            outerRadius={80}
                            dataKey="value"
                        >
                            {formatData(aggregations.ethicalApproach).map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={ETHICS_COLORS[index % ETHICS_COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 5. Geração e Idade (Radar check or grouped bar) - Let's do Generation Bar */}
            <ChartCard title="Gerações da IA" icon={Zap}>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={formatData(aggregations.aiGeneration)} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" width={140} tick={{ fill: '#fff', fontSize: 11 }} />
                        <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#fff" radius={[0, 4, 4, 0]} barSize={25}>
                            <Cell fill="#4c1d95" />
                            <Cell fill="#8b5cf6" />
                            <Cell fill="#c4b5fd" />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 6. Impacto (Pie) */}
            <ChartCard title="Escala de Impacto" icon={Globe}>
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={formatData(aggregations.impactScale)}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            dataKey="value"
                        >
                            {formatData(aggregations.impactScale).map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend verticalAlign="bottom" iconType="diamond" />
                    </PieChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 7. Background Principal */}
            <ChartCard title="Origem Profissional" icon={Briefcase}>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={formatData(aggregations.background)}>
                        <XAxis dataKey="name" hide />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="value" fill="#ad92c9" name="Quantidade" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 8. Nível de Controvérsia */}
            <ChartCard title="Nível de Controvérsia" icon={Eye}>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={formatData(aggregations.controversyLevel)}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#ffffff10" />
                        <XAxis dataKey="name" stroke="#ad92c9" tick={{ fontSize: 12 }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="value" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

        </div>
    );
};

export default AnalyticsDashboard;
