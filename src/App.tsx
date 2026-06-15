import { Code2, Database, Terminal, Server, ArrowUpRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-accent selection:text-brand-bg">

      {/* HEADER / HERO */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-brand-accent font-mono text-sm tracking-wider uppercase block mb-3">
            // Full Stack & Data Engineering
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Olá, sou o Paulo.
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed mb-6">
            Desenvolvedor Full Stack especializado em arquiteturas robustas com <span className="text-brand-accent font-semibold">NestJS</span> e processamento de dados com <span className="text-brand-python font-semibold">Python</span>. Construindo soluções escaláveis de ponta a ponta.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/" target="_blank" className="flex items-center gap-2 text-sm bg-brand-card hover:bg-slate-700 transition px-4 py-2 rounded-lg border border-slate-700">
              <Github size={18} /> GitHub <ArrowUpRight size={14} className="text-slate-500" />
            </a>
            <a href="https://linkedin.com/" target="_blank" className="flex items-center gap-2 text-sm bg-brand-card hover:bg-slate-700 transition px-4 py-2 rounded-lg border border-slate-700">
              <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} className="text-slate-500" />
            </a>
          </div>
        </div>
      </header>

      {/* TRAJETÓRIA ACADÊMICA */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-xl font-bold font-mono text-brand-accent mb-8">// Formação Acadêmica</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-brand-card p-6 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-slate-500">2025 - 2028 (Em andamento)</span>
            <h3 className="font-bold text-lg mt-1">Sistemas de Informação / ADS</h3>
            <p className="text-sm text-slate-400 mt-2">IFRN Campus Natal Central</p>
          </div>
          <div className="bg-brand-card p-6 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-slate-500">2026 (Cursando)</span>
            <h3 className="font-bold text-lg mt-1">Programador Full Stack</h3>
            <p className="text-sm text-slate-400 mt-2">SENAI (Autonomia e Renda)</p>
          </div>
          <div className="bg-brand-card p-6 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-slate-500">Concluído</span>
            <h3 className="font-bold text-lg mt-1">Técnico em Informática</h3>
            <p className="text-sm text-slate-400 mt-2">IFRN Campus Natal ZN</p>
          </div>
        </div>
      </section>

      {/* PROJETO ESTRELA (MICROSSERVIÇOS) */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-xl font-bold font-mono text-brand-accent mb-8">// Projeto em Destaque</h2>

        <div className="bg-brand-card rounded-2xl border border-slate-800 p-8 md:p-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 bg-brand-nest/20 text-brand-nest border border-brand-nest/30 rounded-full text-xs font-mono font-semibold">NestJS</span>
            <span className="px-3 py-1 bg-brand-python/20 text-brand-python border border-brand-python/30 rounded-full text-xs font-mono font-semibold">Python (FastAPI)</span>
            <span className="px-3 py-1 bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-full text-xs font-mono font-semibold">PostgreSQL</span>
          </div>

          <h3 className="text-2xl font-bold mb-3">Ecossistema Datatech: Plataforma de Dados</h3>
          <p className="text-slate-400 leading-relaxed mb-6">
            Uma arquitetura corporativa distribuída. A API principal desenvolvida em NestJS gerencia regras de negócio e persistência. Os dados são transmitidos para um microsserviço assíncrono em Python, responsável por rodar pipelines de análise estatística.
          </p>

          <div className="bg-brand-bg p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-500 mb-6 overflow-x-auto">
            <div className="flex items-center gap-4 min-w-[600px]">
              <div className="p-3 bg-brand-card border border-slate-700 rounded text-center w-40 text-brand-accent font-bold">Vite + React</div>
              <div>──▶</div>
              <div className="p-3 bg-brand-card border border-brand-nest/50 rounded text-center w-44 text-brand-nest font-bold">NestJS API</div>
              <div>──▶</div>
              <div className="p-3 bg-brand-card border border-brand-python/50 rounded text-center w-48 text-brand-python font-bold">Python Analytics</div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK COMPLETA */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-xl font-bold font-mono text-brand-accent mb-8">// Conhecimento Técnico</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-brand-card/50 rounded-xl border border-slate-800 flex items-center gap-3">
            <Code2 className="text-brand-accent" />
            <div>
              <p className="font-bold text-sm">Front-End</p>
              <p className="text-xs text-slate-500">React, TypeScript, Tailwind</p>
            </div>
          </div>
          <div className="p-4 bg-brand-card/50 rounded-xl border border-slate-800 flex items-center gap-3">
            <Server className="text-brand-nest" />
            <div>
              <p className="font-bold text-sm">Back-End Core</p>
              <p className="text-xs text-slate-500">NestJS, Node.js, Express</p>
            </div>
          </div>
          <div className="p-4 bg-brand-card/50 rounded-xl border border-slate-800 flex items-center gap-3">
            <Terminal className="text-brand-python" />
            <div>
              <p className="font-bold text-sm">Data Engineering</p>
              <p className="text-xs text-slate-500">Python, FastAPI, Pandas</p>
            </div>
          </div>
          <div className="p-4 bg-brand-card/50 rounded-xl border border-slate-800 flex items-center gap-3">
            <Database className="text-amber-500" />
            <div>
              <p className="font-bold text-sm">Banco de Dados</p>
              <p className="text-xs text-slate-500">PostgreSQL, Prisma</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}