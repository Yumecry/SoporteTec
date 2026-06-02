import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';
import { Shield, Clock, HeartHandshake, CheckCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen bg-tech-bg text-slate-100 selection:bg-tech-cyan/30 selection:text-slate-100">
      
      {/* Header (Sticky Navbar) */}
      <Header />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Services Section */}
        <Services />

        {/* Why Choose Us / Nosotros Section */}
        <section id="nosotros" className="relative py-24 px-6 bg-slate-950/60 overflow-hidden">
          
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-cyber-grid opacity-30 mask-radial -z-10"></div>
          
          {/* Glowing element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[350px] w-[350px] rounded-full bg-tech-cyan/5 blur-[120px]"></div>

          <div className="mx-auto max-w-7xl">
            
            {/* Header Title */}
            <div className="text-center mb-16">
              <h2 className="text-base font-semibold tracking-wider text-tech-cyan uppercase">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                Comprometidos con tu Infraestructura Tecnológica
              </p>
              <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-tech-cyan to-tech-blue"></div>
            </div>

            {/* Features Columns */}
            <div className="grid gap-8 md:grid-cols-3">
              
              {/* Feature 1: Warranty */}
              <div className="rounded-2xl glass-panel p-8 border-slate-800/80 hover:border-tech-cyan/20 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tech-cyan/10 border border-tech-cyan/30 text-tech-cyan mb-6">
                  <Shield className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-100">
                  Garantía por Escrito
                </h4>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Todos nuestros servicios técnicos están respaldados por una garantía de satisfacción. Si el problema persiste tras nuestra intervención, lo corregimos sin cargos adicionales.
                </p>
              </div>

              {/* Feature 2: Speed */}
              <div className="rounded-2xl glass-panel p-8 border-slate-800/80 hover:border-tech-cyan/20 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tech-cyan/10 border border-tech-cyan/30 text-tech-cyan mb-6">
                  <Clock className="h-6 w-6 animate-pulse" />
                </div>
                <h4 className="text-xl font-bold text-slate-100">
                  Diagnóstico Rápido
                </h4>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Sabemos que tu tiempo es valioso. Realizamos revisiones y diagnósticos rápidos para entregarte soluciones en tiempo récord, minimizando la inactividad de tus herramientas.
                </p>
              </div>

              {/* Feature 3: Certified team */}
              <div className="rounded-2xl glass-panel p-8 border-slate-800/80 hover:border-tech-cyan/20 transition-all duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tech-cyan/10 border border-tech-cyan/30 text-tech-cyan mb-6">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-100">
                  Trato Personalizado
                </h4>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Explicamos los problemas técnicos de forma clara y sin tecnicismos complejos. Te asesoramos honestamente sobre las mejores opciones de reparación o repotenciación de tus dispositivos.
                </p>
              </div>

            </div>

            {/* Checklist elements at bottom */}
            <div className="mt-16 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-sm font-semibold text-slate-300 font-mono">
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-tech-cyan" />
                <span>+10 Años de Experiencia</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-tech-cyan" />
                <span>Técnicos Certificados</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-tech-cyan" />
                <span>Precios Justos y Transparentes</span>
              </span>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
