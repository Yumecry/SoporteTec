import React, { useState } from 'react';
import { Cpu, Menu, X, MessageSquareCode } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Quick WhatsApp message
  const whatsappUrl = "https://wa.me/51955587141?text=Hola,%20deseo%20más%20información%20sobre%20sus%20servicios%20de%20soporte%20técnico.";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/60 bg-tech-bg/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Brand Logo */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 border border-tech-cyan/35 shadow-neon-cyan transition-all duration-300 group-hover:border-tech-cyan group-hover:shadow-neon-cyan-glow">
            <Cpu className="h-5 w-5 text-tech-cyan animate-pulse" />
            <div className="absolute inset-0 -z-10 rounded-xl bg-tech-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="text-xl font-bold tracking-wider text-slate-100 group-hover:text-tech-cyan transition-colors duration-300">
            NEON<span className="text-tech-cyan glow-text-cyan">TECH</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#inicio" className="text-sm font-medium text-slate-300 hover:text-tech-cyan transition-colors duration-200">
            Inicio
          </a>
          <a href="#servicios" className="text-sm font-medium text-slate-300 hover:text-tech-cyan transition-colors duration-200">
            Servicios
          </a>
          <a href="#nosotros" className="text-sm font-medium text-slate-300 hover:text-tech-cyan transition-colors duration-200">
            Nosotros
          </a>
          <a href="#contacto" className="text-sm font-medium text-slate-300 hover:text-tech-cyan transition-colors duration-200">
            Contacto
          </a>
        </nav>

        {/* CTA Contact Button */}
        <div className="hidden md:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 border border-tech-cyan/40 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-all duration-300 hover:border-tech-cyan hover:shadow-neon-cyan hover:scale-[1.02] active:scale-95"
          >
            <MessageSquareCode className="h-4 w-4 text-tech-cyan" />
            <span>Soporte Express</span>
          </a>
        </div>

        {/* Mobile Menu Buttons */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-tech-cyan md:hidden"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-800/80 bg-slate-950 px-6 py-6 transition-all duration-300 animate-fadeIn">
          <nav className="flex flex-col gap-5">
            <a
              href="#inicio"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-tech-cyan"
            >
              Inicio
            </a>
            <a
              href="#servicios"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-tech-cyan"
            >
              Servicios
            </a>
            <a
              href="#nosotros"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-tech-cyan"
            >
              Nosotros
            </a>
            <a
              href="#contacto"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-tech-cyan"
            >
              Contacto
            </a>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-tech-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-400 active:scale-95 shadow-neon-cyan"
            >
              <MessageSquareCode className="h-4 w-4" />
              <span>Soporte Express</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
