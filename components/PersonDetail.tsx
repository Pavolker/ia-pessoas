
import React from 'react';
import { Person } from '../types';

interface PersonDetailProps {
  person: Person;
  onClose: () => void;
}

const PersonDetail: React.FC<PersonDetailProps> = ({ person, onClose }) => {
  const initials = person.name.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-8 bg-[#1a1122]/98 backdrop-blur-xl overflow-y-auto custom-scrollbar">
      <div className="relative w-full max-w-5xl bg-[#1a1122] md:rounded-3xl overflow-hidden shadow-2xl border-x md:border border-[#362348] flex flex-col h-full md:h-auto md:max-h-[95vh]">

        {/* Navigation / Header Sticky */}
        <div className="sticky top-0 z-30 bg-[#1a1122]/90 backdrop-blur-md px-8 py-6 border-b border-[#362348] flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-lg bg-[#8013ec] flex items-center justify-center text-white font-black">
              {initials}
            </div>
            <div>
              <h2 className="text-white font-black text-xl leading-none">{person.name}</h2>
              <p className="text-[#ad92c9] text-[10px] uppercase font-bold tracking-widest mt-1">{person.institution}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#8013ec] rounded-full text-white transition-all border border-[#362348]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path>
            </svg>
          </button>
        </div>

        {/* Dossier Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-16">
          <div className="max-w-4xl mx-auto space-y-20">

            {/* 1. Impact Summary */}
            <section className="relative">
              <div className="absolute -left-8 top-0 bottom-0 w-1 bg-[#8013ec]/30 hidden md:block"></div>
              <h3 className="text-[#8013ec] text-[10px] font-black uppercase tracking-[0.5em] mb-4">Análise de Impacto Estratégico</h3>
              <p className="text-3xl md:text-4xl font-black text-white leading-[1.1] mb-8 italic">
                "{person.strategicImpact || `Atuação fundamental no eixo de ${person.mainArea.toLowerCase()}, redefinindo as fronteiras do que é tecnicamente possível e eticamente aceitável.`}"
              </p>
              <p className="text-xl text-[#ad92c9] leading-relaxed opacity-90">
                {person.description}
              </p>
            </section>

            {/* 2. Intelligence Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-y border-[#362348]/50">
              <div>
                <h4 className="text-[#8013ec] text-[9px] font-black uppercase tracking-widest mb-3">Tese Central</h4>
                <p className="text-white font-bold leading-tight">{person.mainArea}</p>
              </div>
              <div>
                <h4 className="text-[#8013ec] text-[9px] font-black uppercase tracking-widest mb-3">Soberania Geopolítica</h4>
                <p className="text-white font-bold leading-tight">{person.region} — {person.nationality}</p>
              </div>
              <div>
                <h4 className="text-[#8013ec] text-[9px] font-black uppercase tracking-widest mb-3">Escopo</h4>
                <div className="flex flex-wrap gap-1">
                  {person.contributionType.map((t, i) => (
                    <span key={i} className="text-[10px] text-[#ad92c9] font-medium border-b border-[#362348]">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Deep Dive Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-2 bg-red-500 rounded-full"></div>
                  <h3 className="text-white text-xs font-black uppercase tracking-[0.2em]">Dilemas Éticos e Riscos</h3>
                </div>
                <p className="text-[#ad92c9] leading-relaxed">
                  {person.ethicalStakes || "O principal desafio enfrentado reside na tensão entre a velocidade da inovação comercial e a robustez dos marcos de segurança e privacidade necessários para proteger a dignidade humana."}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-2 bg-green-500 rounded-full"></div>
                  <h3 className="text-white text-xs font-black uppercase tracking-[0.2em]">Visão de Futuro (2030)</h3>
                </div>
                <p className="text-[#ad92c9] leading-relaxed">
                  {person.futureVision || "Projeta-se que sua liderança resultará em uma integração mais profunda e transparente da IA nos serviços essenciais, movendo o setor para um paradigma de 'IA por design' em vez de correção reativa."}
                </p>
              </section>
            </div>

            {/* 4. Timeline (Intel Style) */}
            {person.timeline && (
              <section>
                <h3 className="text-[#8013ec] text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-center">Cronologia da Influência</h3>
                <div className="relative">
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-[#362348] hidden md:block"></div>
                  <div className="space-y-12">
                    {person.timeline.map((event, idx) => (
                      <div key={idx} className={`flex flex-col md:flex-row gap-4 md:gap-0 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/2 px-8 flex flex-col justify-center">
                          <span className={`text-[#8013ec] text-2xl font-black mb-1 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>{event.year}</span>
                          <p className={`text-[#ad92c9] text-sm leading-relaxed ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>{event.description}</p>
                        </div>
                        <div className="hidden md:flex w-10 relative z-10 items-center justify-center">
                          <div className="size-3 rounded-full bg-[#1a1122] border-2 border-[#8013ec]"></div>
                        </div>
                        <div className="md:w-1/2"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 5. Key Concepts (Education) */}
            {person.keyConcepts && (
              <section className="bg-[#2a1b38] rounded-3xl p-10 border border-[#362348]">
                <h3 className="text-white text-xs font-black uppercase tracking-[0.2em] mb-6">Conceitos Chave para Entender sua Obra</h3>
                <div className="flex flex-wrap gap-4">
                  {person.keyConcepts.map((concept, idx) => (
                    <div key={idx} className="group cursor-help relative">
                      <span className="text-lg text-white font-bold border-b border-dashed border-[#8013ec] pb-1 hover:text-[#8013ec] transition-colors">
                        {concept}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-[#ad92c9] mt-8 font-bold uppercase opacity-50 tracking-widest">
                  Estes termos são fundamentais para navegar no universo da IA moderna.
                </p>
              </section>
            )}

            {/* 6. Context Note */}
            <div className="py-12 text-center border-t border-[#362348]">
              <p className="text-[#ad92c9] text-xs max-w-lg mx-auto italic">
                "Entender a trajetória de {person.name} é fundamental para compreender como a IA está sendo moldada hoje. Suas decisões afetam diretamente a infraestrutura digital do amanhã."
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonDetail;
