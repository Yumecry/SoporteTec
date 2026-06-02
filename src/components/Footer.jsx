import React from 'react';
import { Cpu, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="border-t border-slate-900 bg-slate-950 py-16 px-6 relative overflow-hidden">
      {/* Light blue overlay */}
      <div className="absolute bottom-0 right-0 -z-10 h-[200px] w-[200px] rounded-full bg-tech-blue/5 blur-[100px]"></div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-2 space-y-4">
            <a href="#inicio" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-tech-cyan/35 text-tech-cyan transition-colors duration-300 group-hover:border-tech-cyan">
                <Cpu className="h-4.5 w-4.5 text-tech-cyan animate-pulse" />
              </div>
              <span className="text-lg font-bold tracking-wider text-slate-100 group-hover:text-tech-cyan transition-colors duration-300">
                NEON<span className="text-tech-cyan">TECH</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Soporte técnico informático especializado de alta calidad. Mantenimiento preventivo, reparaciones urgentes y configuración de redes con atención rápida y garantizada.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-tech-cyan hover:border-tech-cyan/40 hover:shadow-neon-cyan transition-all duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-tech-cyan hover:border-tech-cyan/40 hover:shadow-neon-cyan transition-all duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-tech-cyan hover:border-tech-cyan/40 hover:shadow-neon-cyan transition-all duration-300">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#inicio" className="hover:text-tech-cyan transition-colors duration-200">Inicio</a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-tech-cyan transition-colors duration-200">Servicios</a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-tech-cyan transition-colors duration-200">Nosotros</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-tech-cyan transition-colors duration-200">Contacto</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Horario & Contacto
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <span className="block text-slate-300 font-medium">Lunes a Sábado:</span>
                <span>8:00 AM - 8:00 PM</span>
              </li>
              <li>
                <span className="block text-slate-300 font-medium">Ubicación:</span>
                <span>Lima, Perú (Servicio a Domicilio)</span>
              </li>
              <li>
                <span className="block text-slate-300 font-medium">WhatsApp Directo:</span>
                <a href="https://wa.me/51955587141" target="_blank" rel="noopener noreferrer" className="text-tech-cyan hover:underline inline-flex items-center gap-1">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>+51 955 587 141</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-900"></div>

        {/* Copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {currentYear} NEONTECH. Todos los derechos reservados.</p>
          <p>
            Diseñado con <span className="text-tech-cyan animate-pulse">⚡</span> por CyberDoc
          </p>
        </div>
      </div>
    </footer>
  );
}
