
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Person, Filters } from './types';
import { FULL_PEOPLE_LIST, INITIAL_PEOPLE } from './constants';
import { fetchAIInfluencers } from './services/geminiService';
import { fetchAndParsePeople } from './services/csvService';
import PersonCard from './components/PersonCard';
import FilterBar from './components/FilterBar';
import PersonDetail from './components/PersonDetail';
import ImpactDashboard from './components/ImpactDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ForecastDashboard from './components/ForecastDashboard';
import mdhLogo from './mdh.gif';
import centauroLogo from './centauro.gif';

const App: React.FC = () => {
  // Inicializamos vazio para carregar apenas do CSV (source of truth)
  const [people, setPeople] = useState<Person[]>([]);
  const [csvLoaded, setCsvLoaded] = useState(false);
  const [loading, setLoading] = useState(true); // Começa carregando
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    ageGroup: 'All',
    contributionType: 'All',
    region: 'All',
    role: 'All'
  });

  const manifestoRef = useRef<HTMLElement>(null);
  const peopleRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLElement>(null);
  const forecastRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredPeople = useMemo(() => {
    return people.filter(p => {
      const searchStr = filters.search.toLowerCase();
      const matchesSearch = p.name.toLowerCase().includes(searchStr) ||
        p.mainArea.toLowerCase().includes(searchStr) ||
        p.institution.toLowerCase().includes(searchStr) ||
        p.description.toLowerCase().includes(searchStr);

      const matchesAge = filters.ageGroup === 'All' || p.ageGroup === filters.ageGroup;
      const matchesRegion = filters.region === 'All' || p.region === filters.region;
      const matchesRole = filters.role === 'All' || p.role === filters.role;
      const matchesType = filters.contributionType === 'All' || p.contributionType.includes(filters.contributionType as any);

      return matchesSearch && matchesAge && matchesRegion && matchesRole && matchesType;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [people, filters]);

  useEffect(() => {
    const loadCsvData = async () => {
      try {
        const csvPeople = await fetchAndParsePeople();
        if (csvPeople.length > 0) {
          setPeople(csvPeople);
          setCsvLoaded(true);
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCsvData();
  }, []);

  useEffect(() => {
    if (filters.search.length > 3) {
      const timer = setTimeout(async () => {
        setLoading(true);
        const results = await fetchAIInfluencers(filters.search);
        if (results.length > 0) {
          setPeople(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const newPeople = results.filter(p => !existingIds.has(p.id));
            return [...prev, ...newPeople];
          });
        }
        setLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [filters.search]);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#1a1122]">
      <header className="sticky top-0 z-40 bg-[#1a1122]/90 backdrop-blur-xl border-b border-[#362348] px-6 md:px-12 py-5 flex items-center justify-between relative">
        <div className="w-10"></div>



        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center gap-4 z-10 pointer-events-none">
          <img src={mdhLogo} alt="MDH" className="h-12 w-auto" />
          <h1 className="text-white text-2xl md:text-3xl font-black tracking-widest uppercase leading-none drop-shadow-2xl">
            A BASE HUMANA DA IA
          </h1>
          <img src={centauroLogo} alt="Centauro" className="h-12 w-auto mix-blend-screen" />
        </div>

        <nav className="hidden md:flex items-center gap-8 z-20 relative">
          <button onClick={() => scrollTo(dashboardRef)} className="text-white text-sm font-bold hover:text-[#8013ec] transition-colors">Panorama</button>
          <button onClick={() => scrollTo(forecastRef)} className="text-[#ad92c9] text-sm font-bold hover:text-white transition-colors">Futuro</button>
          <button onClick={() => scrollTo(peopleRef)} className="text-[#ad92c9] text-sm font-bold hover:text-white transition-colors">Pessoas</button>
          <button onClick={() => scrollTo(manifestoRef)} className="text-[#ad92c9] text-sm font-bold hover:text-white transition-colors">Manifesto</button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#2a1b38] rounded-full border border-[#362348]">
            <span className="size-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold text-white uppercase tracking-tighter">{people.length} Pessoas na Base {csvLoaded && '(CSV Carregado)'}</span>
          </div>
        </nav>
      </header>

      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto w-full relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#8013ec]/5 blur-[120px] rounded-full -z-10"></div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column: Hero Text */}
          <div className="flex flex-col">
            <h2 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.95] tracking-tight">
              A IA não se desenvolve sozinha. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8013ec] to-[#ad92c9]">Ela é feita por pessoas.</span>
            </h2>
            <p className="text-xl md:text-2xl text-[#ad92c9] leading-relaxed mb-12 max-w-xl font-medium">
              Explore as trajetórias dos 100 líderes, pesquisadores e visionários que estão moldando o impacto técnico e ético da Inteligência Artificial em 2025.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <button
                onClick={() => scrollTo(peopleRef)}
                className="px-8 py-4 bg-white text-[#1a1122] rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-[#8013ec] hover:text-white transition-all transform hover:-translate-y-1 shadow-2xl shadow-white/5"
              >
                Ver todos os {people.length} perfis
              </button>
              
              <a
                href="https://centauro-ia.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="centauro-btn px-8 py-4 bg-[#2a1b38] text-white rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-[#8013ec] transition-all transform hover:-translate-y-1 shadow-2xl border border-[#362348] flex items-center gap-2 group"
              >
                <img src={centauroLogo} alt="Centauro" className="h-6 w-auto mix-blend-screen group-hover:brightness-125 transition-all" />
                <span>Centauro</span>
              </a>

              <div className="flex bg-[#2a1b38] rounded-2xl p-1.5 border border-[#362348]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-[#8013ec] text-white shadow-xl' : 'text-[#ad92c9] hover:text-white'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M112,40V112H40V40h72m8-16H32A16,16,0,0,0,16,40v80a16,16,0,0,0,16,16h88a16,16,0,0,0,16-16V40a16,16,0,0,0-16-16Zm104,16v72H144V40h80m8-16H136a16,16,0,0,0-16,16v80a16,16,0,0,0,16,16h88a16,16,0,0,0,16-16V40a16,16,0,0,0-16-16ZM112,144v72H40V144h72m8-16H32a16,16,0,0,0-16,16v80a16,16,0,0,0,16,16h88a16,16,0,0,0,16-16V144a16,16,0,0,0-16-16Zm104,16v72H144V144h80m8-16H136a16,16,0,0,0-16,16v80a16,16,0,0,0,16,16h88a16,16,0,0,0,16-16V144a16,16,0,0,0-16-16Z"></path></svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-[#8013ec] text-white shadow-xl' : 'text-[#ad92c9] hover:text-white'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm184,56H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Manifesto */}
          <div className="relative group" ref={manifestoRef}>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#8013ec] to-[#ad92c9] rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-[#2a1b38]/80 backdrop-blur-xl border border-[#362348] p-8 rounded-3xl overflow-hidden hover:border-[#8013ec]/50 transition-colors h-full flex flex-col">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor" className="text-white transform rotate-12">
                   <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                 </svg>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8013ec] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#8013ec]"></span>
                </span>
                <span className="text-[#ad92c9] text-xs font-bold uppercase tracking-widest">Manifesto</span>
              </div>

              <h3 className="text-2xl font-white font-bold text-white mb-4">Propósito Central</h3>
              
              <div className="overflow-y-auto max-h-[400px] pr-2 space-y-4 text-[#ad92c9] text-sm leading-relaxed text-justify custom-scrollbar">
                <p className="font-bold text-white italic">
                  "Apresentar a evolução da Inteligência Artificial a partir das pessoas que a constroem."
                </p>
                <p>
                  Nenhum assunto tem mais postagens no mundo contemporâneo do que a ferramenta de inteligência artificial. São postagens variadas, que vão desde a informação dos últimos avanços da tecnologia, até o desastre iminente do seu uso, com a aniquilação da espécie humana.
                </p>
                <p>
                  Entre um alarme e uma notícia jornalística ou científica, estão milhares de detalhes, sobre hardware, gastos de recursos naturais, até ondas de divórcios causados por esse interlocutor cibernético, que é capaz de encantar pessoas desiludidas.
                </p>
                <p>
                  No mês de dezembro a "Time Magazine" publicou sua edição anual "THE 100 MOST INFLUENTIAL PEOPLE IN AI 2025". Aproveitamos o excelente trabalho da revista para aprofundar nosso conhecimento sobre essas pessoas que influenciaram o desenvolvimento da IA. Abordamos esse grupo como uma "amostra demográfica" de pessoas que estão, de uma forma ou de outra, do ponto de vista da revista, mergulhadas no uso, aplicação, avanço, monetização e comercialização da IA.
                </p>
                <p>
                  Uma passada de olhos rápida pela lista deverá reconhecer, em primeiro lugar, a sua pluralidade - mérito para a revista. Por outro, algum estranhamento, já que o Papa consta na lista, com sua devida justificativa. De uma forma ou de outra, o ponto que nos animou a tratar do assunto através desse aplicativo, é a dimensão humana básica, essencial e óbvia que garante a existência e o impacto da tecnologia.
                </p>
                <p>
                  Aprofundamos os dados da Time com mais de 13 outras variáveis, de modo que seja possível termos consciência e lucidez sobre o esforço humano que possibilita que a tecnologia tenha chegado onde chegou e, mais importante, onde poderá chegar. Afinal, o fazer concreto dessas pessoas, que evidentemente são apenas a ponta de vários icebergs, apenas indica a multidão de humanos empenhados dioturnamente no desenvolvimento dessa tecnologia.
                </p>
                <p className="font-bold text-white text-right pt-2">
                  Paulo Volker
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Panorama Section */}
      <section ref={dashboardRef} className="px-6 md:px-12 py-12 max-w-7xl mx-auto w-full scroll-mt-24">
        <h2 className="text-[#8013ec] text-2xl md:text-3xl font-black uppercase tracking-tighter mb-12 text-center">Dados Gerais sobre os 100 maiores Influenciadores da IA</h2>
        <ImpactDashboard people={people} />
      </section>

      {/* NEW: Forecast/Prediction Section */}
      <section ref={forecastRef} className="px-6 md:px-12 py-12 max-w-7xl mx-auto w-full scroll-mt-24 bg-gradient-to-b from-[#1a1122] to-[#2a1b38]/20">
        <h2 className="text-[#8013ec] text-2xl md:text-3xl font-black uppercase tracking-tighter mb-12 text-center">Projeções e Tendências Futuras (2026-2030)</h2>
        <ForecastDashboard people={people} />
      </section>

      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto w-full scroll-mt-24">
        <div className="mb-20">
          <h2 className="text-[#ad92c9] text-sm font-bold uppercase tracking-widest mb-6 border-b border-[#362348] pb-4">Análise Detalhada dos 100</h2>
          {people.length > 0 && <AnalyticsDashboard people={people} />}
        </div>

        <div ref={peopleRef} className="scroll-mt-24 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-white text-3xl font-black uppercase tracking-tighter">Explorar Base</h2>
            <p className="text-[#ad92c9] text-xs font-bold uppercase tracking-widest mt-1">Filtros e busca avançada</p>
            <p className="text-white text-[10px] uppercase tracking-wider mt-2 opacity-80">(dados da revista Times - The 100 Most Influential People in AI 2025)</p>
          </div>
        </div>
        <FilterBar filters={filters} setFilters={setFilters} />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-6">
            <div className="size-16 border-4 border-[#362348] border-t-[#8013ec] rounded-full animate-spin"></div>
            <div className="text-center">
              <p className="text-white font-black text-xl mb-1">Processando busca...</p>
              <p className="text-[#ad92c9] text-sm font-medium">A IA auxilia na recuperação de dados biográficos.</p>
            </div>
          </div>
        ) : filteredPeople.length > 0 ? (
          <div className={viewMode === 'grid'
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            : "flex flex-col gap-4"
          }>
            {filteredPeople.map(person => (
              <PersonCard
                key={person.id}
                person={person}
                viewMode={viewMode}
                onClick={setSelectedPerson}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-[#2a1b38]/30 rounded-3xl border border-dashed border-[#362348]">
            <h3 className="text-white text-2xl font-black mb-3">Nenhum rastro encontrado</h3>
            <p className="text-[#ad92c9] max-w-md mx-auto">A busca não retornou ninguém com esses critérios entre as {people.length} pessoas da base.</p>
          </div>
        )}
      </section>

      {selectedPerson && (
        <PersonDetail
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}

      <footer className="border-t border-[#362348] bg-[#1a1122] py-20 px-6 md:px-12 text-center">
        <a 
          href="http://www.mdh-hability.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#2a1b38] border border-[#362348] rounded-full text-[#ad92c9] text-sm font-bold hover:bg-[#8013ec] hover:text-white hover:border-[#8013ec] transition-all mb-8 group"
        >
          <span>Conheça a MDH</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
        <p className="text-[#ad92c9]/60 text-xs">Copyright © 2025 - MDH - versão 1.0 - desenvolvido por P.Volker</p>
      </footer>
    </div>
  );
};

export default App;
