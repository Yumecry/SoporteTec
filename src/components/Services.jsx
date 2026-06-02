import React from 'react';
import { 
  Monitor, 
  Wrench, 
  Terminal, 
  Rocket, 
  Network, 
  Cable, 
  Home, 
  Printer, 
  Cpu, 
  ArrowUpCircle,
  ExternalLink
} from 'lucide-react';

export default function Services() {
  
  // Phone and pre-filled messages mapping
  const phone = "51955587141";
  
  const mainServices = [
    {
      title: "Mantenimiento de computadoras y laptops",
      description: "Limpieza interna profunda, cambio de pasta térmica de alto rendimiento y chequeo de hardware para evitar sobrecalentamiento.",
      icon: Monitor,
      message: "Hola, deseo más información y una cotización sobre el mantenimiento de computadoras y laptops."
    },
    {
      title: "Reparación de equipos",
      description: "Diagnóstico y solución de fallas físicas, reparación de placas base, pantallas rotas, bisagras y problemas eléctricos.",
      icon: Wrench,
      message: "Hola, requiero soporte técnico para la reparación de mis equipos de cómputo."
    },
    {
      title: "Instalación de sistemas operativos",
      description: "Instalación limpia de Windows 10/11 o Linux. Incluye controladores originales, utilitarios y respaldo de tus datos.",
      icon: Terminal,
      message: "Hola, deseo más información y una cotización sobre la instalación de sistemas operativos."
    },
    {
      title: "Optimización y limpieza",
      description: "Aceleración de sistemas lentos, depuración de archivos basura, eliminación de malware/virus y configuración de arranque.",
      icon: Rocket,
      message: "Hola, me interesa optimizar y hacer una limpieza de mi computadora. ¿Qué servicios incluye?"
    },
    {
      title: "Configuración de redes e internet",
      description: "Configuración de routers, repetidores, redes Wi-Fi de alta velocidad, cableado estructurado y solución de pérdidas de señal.",
      icon: Network,
      message: "Hola, requiero ayuda para la configuración de redes e internet en mi domicilio u oficina."
    },
    {
      title: "Limpieza de puertos ópticos",
      description: "Limpieza especializada y mantenimiento preventivo de puertos de comunicación, unidades ópticas y conectores de alta velocidad.",
      icon: Cable,
      message: "Hola, me gustaría agendar una limpieza de puertos ópticos. ¿Cuál es el costo y procedimiento?"
    }
  ];

  const otherServices = [
    {
      title: "Soporte técnico a domicilio",
      description: "Llevamos nuestro taller técnico hasta la comodidad de tu hogar u oficina para reparaciones rápidas.",
      badge: "costo adicional",
      icon: Home,
      message: "Hola, requiero soporte técnico a domicilio. ¿Cuáles son sus tarifas y disponibilidad?"
    },
    {
      title: "Instalación de impresoras",
      description: "Conexión local y en red para impresoras multifuncionales. Configuración de escáner y controladores de impresión.",
      icon: Printer,
      message: "Hola, necesito asistencia técnica para la instalación y configuración de una impresora."
    },
    {
      title: "Venta de componentes de PC",
      description: "Procesadores, tarjetas de video, fuentes de poder certificadas, almacenamiento SSD y memorias RAM de las mejores marcas.",
      icon: Cpu,
      message: "Hola, deseo consultar sobre la disponibilidad y precios de venta de componentes de PC."
    },
    {
      title: "Actualización de hardware",
      description: "Asesoría y repotenciación completa de tu equipo: cambio a discos de estado sólido (SSD) y ampliación de memoria RAM.",
      icon: ArrowUpCircle,
      message: "Hola, me gustaría recibir asesoría y cotización para realizar una actualización de hardware en mi computadora."
    }
  ];

  const getWhatsAppLink = (text) => {
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="servicios" className="relative py-24 px-6 bg-slate-950/40">
      
      {/* Visual Accent Gradients */}
      <div className="absolute top-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-tech-cyan/5 blur-[150px]"></div>
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-tech-blue/5 blur-[150px]"></div>

      <div className="mx-auto max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-base font-semibold tracking-wider text-tech-cyan uppercase">
            Nuestras Especialidades
          </h2>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl md:text-5xl">
            Servicios Profesionales de Soporte
          </p>
          <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-tech-cyan to-tech-blue"></div>
          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Haz clic en cualquiera de nuestras tarjetas de servicio para cotizar y comunicarte directamente con nuestro personal especializado vía WhatsApp.
          </p>
        </div>

        {/* Services Grid (2 Columns) */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-start">
          
          {/* Column 1: Servicios Principales */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tech-cyan/10 border border-tech-cyan/30 text-tech-cyan text-sm font-bold font-mono">01</span>
              <h3 className="text-2xl font-bold text-slate-100 tracking-wide">
                Servicios Principales
              </h3>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
              {mainServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <a
                    key={index}
                    href={getWhatsAppLink(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col justify-between rounded-2xl glass-card p-6 shadow-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-neon-cyan"
                  >
                    <div>
                      {/* Icon Container */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-tech-cyan transition-all duration-300 group-hover:border-tech-cyan group-hover:bg-tech-cyan/10">
                        <IconComponent className="h-6 w-6 transition-all duration-300 group-hover:scale-110" />
                      </div>
                      
                      {/* Service Title */}
                      <h4 className="mt-4 text-lg font-bold text-slate-200 group-hover:text-tech-cyan transition-colors duration-300">
                        {service.title}
                      </h4>
                      
                      {/* Description */}
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Footer Trigger Indicator */}
                    <div className="mt-6 flex items-center justify-end text-xs text-tech-cyan/50 font-medium group-hover:text-tech-cyan transition-colors duration-300">
                      <span className="mr-1">Cotizar</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Otros Servicios */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tech-blue/10 border border-tech-blue/30 text-tech-blue text-sm font-bold font-mono">02</span>
              <h3 className="text-2xl font-bold text-slate-100 tracking-wide">
                Otros Servicios
              </h3>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
              {otherServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <a
                    key={index}
                    href={getWhatsAppLink(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col justify-between rounded-2xl glass-card p-6 border-slate-800/50 shadow-lg hover:border-tech-blue/40 transition-all duration-300 hover:scale-[1.03] hover:shadow-neon-blue"
                  >
                    <div>
                      {/* Icon Container */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 text-tech-blue transition-all duration-300 group-hover:border-tech-blue group-hover:bg-tech-blue/10">
                        <IconComponent className="h-6 w-6 transition-all duration-300 group-hover:scale-110" />
                      </div>
                      
                      {/* Service Title */}
                      <h4 className="mt-4 text-lg font-bold text-slate-200 group-hover:text-tech-blue transition-colors duration-300">
                        {service.title}
                        {service.badge && (
                          <span className="ml-2 inline-block rounded-full bg-tech-blue/15 px-2 py-0.5 text-[10px] font-semibold text-tech-blue uppercase tracking-wide border border-tech-blue/20">
                            {service.badge}
                          </span>
                        )}
                      </h4>
                      
                      {/* Description */}
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Footer Trigger Indicator */}
                    <div className="mt-6 flex items-center justify-end text-xs text-tech-blue/50 font-medium group-hover:text-tech-blue transition-colors duration-300">
                      <span className="mr-1">Consultar</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* High-impact Glowing Slogan Banner */}
        <div className="relative mt-24 rounded-3xl overflow-hidden glass-panel border-slate-800/80 p-8 md:p-12 shadow-[0_0_50px_rgba(6,182,212,0.05)] text-center neon-border-pulse">
          {/* Subtle circuit-like ambient overlay inside banner */}
          <div className="absolute inset-0 bg-cyber-grid opacity-10 -z-10"></div>
          
          <span className="text-xs font-bold tracking-widest text-tech-cyan uppercase">Compromiso Total</span>
          <h3 className="mt-3 text-3xl font-extrabold tracking-wide text-slate-100 md:text-4xl lg:text-5xl uppercase glow-text-cyan tracking-widest">
            Atención rápida y garantizada
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-slate-400 text-sm md:text-base">
            Todos nuestros servicios cuentan con garantía real de satisfacción y soporte posventa directo. Resolvemos tus emergencias de forma rápida y eficaz.
          </p>
          <div className="mt-8">
            <a
              href={`https://wa.me/${phone}?text=Hola,%20requiero%20asistencia%20inmediata.%20¿Podrían%20ayudarme?`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-tech-cyan px-6 py-3.5 text-sm font-bold text-slate-950 shadow-neon-cyan hover:bg-cyan-400 hover:shadow-neon-cyan-glow transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Solicitar Soporte Ahora</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
