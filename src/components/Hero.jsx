import React from 'react';
import { ShieldCheck, ArrowDown, HelpCircle, HardDrive } from 'lucide-react';

export default function Hero() {
  const whatsappContact = "https://wa.me/51955587141?text=Hola,%20requiero%20soporte%20técnico.%20¿Podrían%20ayudarme?";

  return (
    <section id="inicio" className="relative flex min-h-[85vh] items-center justify-center overflow-hidden py-20 px-6">
      
      {/* Background Neon Glows and Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-60 mask-radial -z-10"></div>
      
      {/* Cyan Light Glow */}
      <div className="absolute top-[20%] left-[20%] -z-10 h-[300px] w-[300px] rounded-full bg-tech-cyan/10 blur-[120px] md:h-[450px] md:w-[450px]"></div>
      {/* Blue Light Glow */}
      <div className="absolute bottom-[20%] right-[20%] -z-10 h-[300px] w-[300px] rounded-full bg-tech-blue/15 blur-[120px] md:h-[450px] md:w-[450px]"></div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-5xl text-center">
        
        {/* Tech Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-tech-cyan/25 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-tech-cyan shadow-neon-cyan animate-bounce-slow">
          <ShieldCheck className="h-4 w-4" />
          <span>Soporte Informático Certificado & Garantizado</span>
        </div>

        {/* Hero Headline */}
        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
          Soluciones de Soporte Técnico <br />
          <span className="bg-gradient-to-r from-tech-cyan via-tech-blue to-tech-accent bg-clip-text text-transparent glow-text-cyan">
            Rápidas, Seguras e Inmediatas
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-lg md:text-xl">
          ¿Tu laptop está lenta? ¿Necesitas reparar tu PC o configurar tu red? Ofrecemos diagnóstico experto, mantenimiento preventivo y reparación a domicilio con atención garantizada.
        </p>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          
          <a
            href="#servicios"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-tech-cyan px-7 py-4 text-sm font-semibold text-slate-950 shadow-neon-cyan transition-all duration-300 hover:bg-cyan-400 hover:shadow-neon-cyan-glow hover:scale-[1.03] active:scale-95"
          >
            <span>Explorar Servicios</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>

          <a
            href={whatsappContact}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 px-7 py-4 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-tech-blue/60 hover:text-slate-100 hover:shadow-neon-blue hover:scale-[1.03] active:scale-95"
          >
            <HelpCircle className="h-4 w-4 text-tech-blue" />
            <span>Consultar Técnico</span>
          </a>

        </div>

        {/* High-tech Hardware Floating Indicator (Visual Interest) */}
        <div className="mx-auto mt-16 max-w-sm rounded-2xl glass-panel p-4 border-slate-800/80 shadow-[0_0_50px_rgba(2,6,23,0.8)] neon-border-pulse">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-tech-cyan" />
              <span>ESTADO DE RED</span>
            </div>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
