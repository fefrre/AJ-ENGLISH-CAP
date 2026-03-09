'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Check, 
  ShieldCheck, 
  Lock, 
  Clock, 
  Briefcase, 
  Star, 
  ArrowRight, 
  X, 
  User, 
  Building2, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText
} from 'lucide-react';

// ==========================================
// 1. CONFIGURACIÓN Y TEMA
// ==========================================

const VIP_THEME = {
  colors: {
    bg: "#00172D",        // Navy Profundo
    bgCard: "#08101C",    // Navy Tarjeta
    gold: "#D4AF37",      // Dorado Principal
    goldLight: "#F3E5AB", // Dorado Claro
    goldDark: "#B8860B",  // Dorado Oscuro
    success: "#22c55e",   // Verde Éxito
    text: "#F5F6FA"       // Blanco Porcelana (VIP Document)
  },
  links: {
    vipStripe: "https://buy.stripe.com/bJe9AUbMgaTb39rdjggbm0d",
    standardStripe: "https://buy.stripe.com/7sY28s17Cgdv39rgvsgbm0c",
    terminos: "/terminos",
    privacidad: "/privacidad"
  }
};

const BENEFITS_DATA = [
    { 
      title: "20 Horas de Coaching (Doble)", 
      highlight: "Valor: $4,000", 
      desc: "Duplica tu exposición 1:1. Incluye módulos avanzados de reducción de acento y fluidez nativa." 
    },
    { 
      title: "Acceso Privado a AJ (WhatsApp)", 
      highlight: "Exclusivo VIP", 
      desc: "Consultoría de bolsillo. Feedback el mismo día para dudas urgentes antes de reuniones clave." 
    },
    { 
      title: "Estrategia de Negociación", 
      highlight: "Alto ROI", 
      desc: "Roleplay específico para negociar tu sueldo. Psicología y frases exactas para aumentar tu oferta." 
    },
    { 
      title: "Auditoría Perfil VIP", 
      highlight: "Headhunters", 
      desc: "Optimización de LinkedIn y CV para atraer reclutadores internacionales de alto nivel." 
    }
];

// Datos extraídos del documento "AJ Eng CAP Testimonial V1" - Sección VIP
const VIP_TESTIMONIALS = [
  {
    initials: "TA",
    name: "Taty",
    role: "Ejecutiva · Práctica Privada",
    quote: "¡Gracias, está hecho! En medio de dificultades personales, ¡obtuve un puntaje muy bueno!",
    score: "IELTS 5.0 → 7.5 (8 meses)"
  },
  {
    initials: "CA",
    name: "Catarina",
    role: "Profesionista IT · Reubicada",
    quote: "¡Obtuve 7.5, y 8.5 en listening! Estoy muy feliz, ¡gracias!",
    score: "IELTS 5.5 → 7.5 (2.5 meses)"
  },
  {
    initials: "KA",
    name: "Alexa",
    role: "Arquitecta",
    quote: "Gracias a este programa, mejoré mi CV, gané confianza y logré reubicarme al extranjero para avanzar en mi carrera.",
    score: "Alcanzó nivel B2 (1 mes)"
  },
  {
    initials: "NA",
    name: "Natalie",
    role: "Coordinadora · Industria Viajes",
    quote: "Gracias por las clases muy interesantes y útiles. Informativas, educativas y divertidas. Te involucraste en cada clase.",
    score: "IELTS B2 → C1 (5 meses)"
  },
  {
    initials: "AR",
    name: "Alejandro",
    role: "Profesionista · Google/Amazon",
    quote: "El programa me dio las herramientas y la confianza para alcanzar mis objetivos profesionales a nivel internacional.",
    score: "Alcanzó nivel B2 (1 mes)"
  }
];

const PRIVATE_STORIES = [
  "Un productor de cine que alcanzó nivel C2 para trabajar en Vancouver.",
  "Un ex-CEO convertido en psicoterapeuta que necesitaba inglés avanzado para práctica internacional.",
  "Una arquitecta que se reubicó al extranjero y duplicó sus ingresos.",
  "Profesionistas en TI que obtuvieron aumentos salariales de 2x-5x después de mejorar su inglés."
];

const VIP_REASONS = [
  "Confidencialidad completa (NDA disponible)",
  "Horarios flexibles para ejecutivos ocupados",
  "Curriculum personalizado por industria",
  "Acceso directo a AJ para estrategia de carrera"
];

// ==========================================
// 2. HOOKS PERSONALIZADOS
// ==========================================

const useCountdown = (initialSeconds: number) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return { formattedTime };
};

// ==========================================
// 3. COMPONENTES UI REUTILIZABLES
// ==========================================

const SecurityBadge = () => (
  <div 
    className="flex flex-wrap items-center justify-center gap-4 text-[10px] md:text-xs text-gray-400 mt-6 p-3 bg-white/5 rounded-lg border border-white/5"
    role="note" 
    aria-label="Insignias de seguridad"
  >
    <div className="flex items-center gap-1.5">
      <Lock className="w-3 h-3 text-green-500" aria-hidden="true" />
      <span>256-bit SSL Secure</span>
    </div>
    <div className="w-px h-3 bg-gray-700 hidden md:block" aria-hidden="true"></div>
    <div className="flex items-center gap-1.5">
      <ShieldCheck className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
      <span>Garantía de Satisfacción</span>
    </div>
    <div className="w-px h-3 bg-gray-700 hidden md:block" aria-hidden="true"></div>
    <div className="flex items-center gap-1.5">
      <Building2 className="w-3 h-3 text-blue-400" aria-hidden="true" />
      <span>Entidad Verificada</span>
    </div>
  </div>
);

const AlumniLogos = () => (
  <div className="py-8 border-t border-white/5 mt-8">
    <p className="text-center text-xs text-gray-500 uppercase tracking-widest mb-4">Nuestros alumnos VIP trabajan en:</p>
    <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
       {['Deloitte.', 'PwC', 'KPMG', 'Oracle', 'BBVA'].map((logo, i) => (
         <span key={i} className="text-lg font-bold text-gray-300 font-serif">{logo}</span>
       ))}
    </div>
  </div>
);

const BenefitAccordion = ({ title, highlight, description }: { title: string, highlight?: string, description: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`w-full py-4 px-4 flex items-start gap-4 cursor-pointer transition-colors duration-300 text-left group ${isOpen ? 'bg-[#D4AF37]/5' : 'hover:bg-white/5'}`}
      >
        <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center border transition-all duration-300 flex-shrink-0 ${isOpen ? 'border-[#D4AF37] bg-[#D4AF37] text-black shadow-[0_0_10px_#D4AF37]' : 'border-gray-600 text-transparent'}`}>
          <Check className="w-3 h-3" strokeWidth={4} />
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
             <span className={`text-sm font-bold transition-colors ${isOpen ? 'text-white' : 'text-gray-300'}`}>
                {title}
             </span>
             {highlight && (
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded-full w-fit bg-[#D4AF37]/10">
                    {highlight}
                </span>
             )}
          </div>
          
          <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'}`}>
             <div className="overflow-hidden">
                <p className="text-xs text-gray-400 leading-relaxed font-light pl-2 border-l-2 border-[#D4AF37]/50">
                  {description}
                </p>
             </div>
          </div>
        </div>

        <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#D4AF37]' : ''}`} />
      </button>
    </div>
  );
};

// Carrusel VIP estilo Ejecutivo (Gold/Navy)
const VipTestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % VIP_TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + VIP_TESTIMONIALS.length) % VIP_TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mb-6 bg-[#050B14] border border-[#D4AF37]/10 rounded-xl p-6 relative overflow-hidden">
        {/* Adorno de fondo */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#D4AF37] blur-[60px] opacity-10 rounded-full pointer-events-none"></div>
        
        <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Resultados Ejecutivos</span>
            <div className="flex gap-2">
                <button onClick={prevSlide} className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={nextSlide} className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"><ChevronRight className="w-4 h-4" /></button>
            </div>
        </div>

        <div className="relative min-h-[140px]">
           {VIP_TESTIMONIALS.map((testimonial, index) => (
             <div 
                key={index} 
                className={`transition-all duration-500 absolute inset-0 ${index === currentIndex ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'}`}
             >
                <div className="flex gap-4">
                    {/* Círculo Gradiente Dorado */}
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-[#00172D] shrink-0"
                         style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #C9B37F 100%)' }}>
                        {testimonial.initials}
                    </div>
                    <div>
                        <div className="flex gap-0.5 mb-1">
                            {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />)}
                        </div>
                        <p className="text-sm text-[#F5F6FA] italic font-light leading-relaxed mb-3">
                            "{testimonial.quote}"
                        </p>
                        <div className="border-l border-[#D4AF37]/30 pl-3">
                            <p className="text-[#D4AF37] font-bold text-sm">{testimonial.name}</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wide">{testimonial.role}</p>
                            <p className="text-xs text-[#C9B37F] font-bold mt-1">{testimonial.score}</p>
                        </div>
                    </div>
                </div>
             </div>
           ))}
        </div>
    </div>
  );
};

// Componente Historias Privadas
const ConfidentialStories = () => {
    return (
        <div className="mb-10 p-5 rounded-xl border border-white/5 bg-[#00172D] relative">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                <Lock className="w-4 h-4 text-[#D4AF37]" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Historias de Éxito Confidenciales</h4>
            </div>
            
            <div className="space-y-3 mb-6">
                {PRIVATE_STORIES.map((story, i) => (
                    <div key={i} className="flex gap-3 items-start">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50 shrink-0"></div>
                        <p className="text-xs text-gray-400 leading-snug">{story}</p>
                    </div>
                ))}
            </div>

            <div className="bg-[#D4AF37]/5 p-3 rounded-lg border border-[#D4AF37]/10">
                <p className="text-[10px] text-[#D4AF37] font-bold uppercase mb-2 tracking-wide">¿Por qué eligen VIP?</p>
                <div className="grid gap-2">
                    {VIP_REASONS.map((reason, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <Check className="w-3 h-3 text-[#D4AF37]" />
                            <span className="text-[11px] text-gray-300">{reason}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Componente Meet AJ (Adaptado al Tema Oscuro VIP)
const MeetAJ = () => {
  return (
    <section id="meet-aj" className="py-16 md:py-24 border-t border-white/5 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="bg-[#08101C] rounded-[2rem] p-6 md:p-12 shadow-xl shadow-black/50 border border-[#D4AF37]/20 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-2 h-full bg-[#D4AF37] hidden md:block"></div>
           <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
             <div className="w-full md:w-1/3">
               <div className="aspect-[4/5] bg-gray-900 rounded-xl overflow-hidden relative shadow-inner group border-4 border-[#D4AF37]/10 shadow-lg mx-auto max-w-[280px] md:max-w-none">
                 
                 {/* IMAGEN DE AJ (SVG) */}
                 <img
                    src="/AJimage.svg" 
                    alt="AJ - Estratega de Carrera"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                      if (sibling) {
                        sibling.style.display = "flex";
                      }
                    }}
                  />

                 {/* Fallback */}
                 <div className="absolute inset-0 hidden items-center justify-center text-gray-500 font-bold bg-gray-900">
                   FOTO AJ
                 </div>

                 <div className="absolute bottom-4 left-4 right-4 bg-[#00172D]/90 backdrop-blur-sm p-3 rounded-lg border border-[#D4AF37]/30 text-center">
                   <p className="text-[#D4AF37] font-bold text-xl">17+ Años</p>
                   <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                     Experiencia Global
                   </p>
                 </div>
               </div>
             </div>
             
             <div className="w-full md:w-2/3 text-center md:text-left">
               <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                 <span className="w-8 h-[2px] bg-[#D4AF37]"></span>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                   El Mentor
                 </span>
               </div>
               <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6">
                 "Tu éxito es mi obsesión."
               </h3>
               <p className="text-gray-400 leading-relaxed mb-8 text-base md:text-lg">
                 No soy un profesor de inglés tradicional. Soy un{" "}
                 <strong className="text-[#F5F6FA]">Estratega de Carrera</strong>. He pasado 17 años
                 descifrando los patrones de los exámenes para que tú no tengas
                 que hacerlo. Mi enfoque es técnico, preciso y orientado a
                 resultados financieros.
               </p>
               <div className="flex flex-wrap justify-center md:justify-start gap-3">
                 <span className="px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-bold uppercase tracking-wide border border-[#D4AF37]/30">
                   Examinador Certificado
                 </span>
                 <span className="px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-bold uppercase tracking-wide border border-[#D4AF37]/30">
                   Coach de Negocios
                 </span>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER SIMPLIFICADO ---
const LegalFooter = () => (
  <footer className="border-t border-white/10 mt-16 py-12 px-6 bg-[#020c17] text-xs text-gray-500">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
        <a href={VIP_THEME.links.terminos} className="hover:text-white transition-colors">
          Términos y Condiciones
        </a>
        <a href={VIP_THEME.links.privacidad} className="hover:text-white transition-colors">
          Política de Privacidad
        </a>
      </div>
      <div className="flex flex-col items-center md:items-end opacity-80">
        <p>Pagos procesados por <strong>Stripe Inc.</strong></p>
        <p className="mt-1 text-[10px] flex items-center gap-1">
           <Lock className="w-3 h-3" /> Transacción Encriptada 256-bit
        </p>
      </div>
    </div>
  </footer>
);

// ==========================================
// 4. COMPONENTES DE SECCIÓN
// ==========================================

const OrderSummary = () => {
  const router = useRouter();
  const handleStandardCheckout = () => {
    window.location.href = VIP_THEME.links.standardStripe;
  };

  return (
    <section 
        className="lg:col-span-4 lg:order-1 order-2 border border-white/10 rounded-2xl p-6 bg-[#0B1A28] opacity-80 hover:opacity-100 transition-opacity"
        aria-labelledby="summary-title"
    >
      <h3 id="summary-title" className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
        Resumen de tu Orden Básica
      </h3>
      <ul className="space-y-4 mb-6">
        <li className="flex items-center gap-3 text-sm text-gray-300">
            <Check className="w-4 h-4 text-green-500" aria-hidden="true" /> Programa 10 Horas
        </li>
        <li className="flex items-center gap-3 text-sm text-gray-300">
            <Check className="w-4 h-4 text-green-500" aria-hidden="true" /> Plataforma de Estudio
        </li>
        <li className="flex items-center gap-3 text-sm text-gray-500">
            <X className="w-4 h-4" aria-hidden="true" /> Sin Coaching Salarial
        </li>
        <li className="flex items-center gap-3 text-sm text-gray-500">
            <X className="w-4 h-4" aria-hidden="true" /> Sin Acceso Directo a AJ
        </li>
      </ul>
      <div className="flex justify-between items-center text-sm mb-4 pt-4 border-t border-white/5">
        <span className="text-gray-400">Total a pagar hoy:</span>
        <span className="text-white font-mono font-bold">$2,000 MXN</span>
      </div>
      <button 
        onClick={handleStandardCheckout}
        className="w-full py-3 rounded-lg border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest hover:bg-white/5 hover:text-white transition-colors focus:ring-2 focus:ring-gray-500 focus:outline-none"
        aria-label="Finalizar compra solo con plan estándar"
      >
        Finalizar con Plan Estándar
      </button>
      <div className="mt-6 flex items-center gap-4 p-4 border border-white/5 rounded-xl bg-[#08121f]">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-white font-bold border border-[#D4AF37]/30">AJ</div>
          <div>
            <p className="text-sm font-bold text-white">Entrenado por AJ</p>
            <p className="text-[10px] text-gray-400">17+ Años. Examinador Certificado.</p>
          </div>
      </div>
    </section>
  );
};

const VipOfferCard = () => {
  const router = useRouter();

  const handleVipCheckout = () => {
    window.location.href = VIP_THEME.links.vipStripe;
  };

  const handleDecline = () => {
    window.location.href = VIP_THEME.links.standardStripe;
  };

  return (
    <section className="lg:col-span-8 lg:order-2 order-1 relative">
      <div className="relative bg-[#08101C] border border-[#D4AF37]/30 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.5)] overflow-hidden">
          
          {/* Header de la Tarjeta */}
          <div className="bg-[#D4AF37]/10 border-b border-[#D4AF37]/20 px-6 py-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
           {/*<div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase tracking-widest">
                <Star className="w-4 h-4 fill-[#D4AF37]" />
                Upgrade VIP | Válido hasta el 30 Dic.
            </div>*/}
            <p className="text-gray-400 text-xs font-light">
                <span className="text-white font-bold">Nota:</span> Este pago reemplaza tu orden anterior.
            </p>
          </div>

          <div className="p-6 md:p-10">
            {/* Precio y Título */}
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-8">
                <div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2 font-heading">
                        Maximiza tu ROI Profesional
                    </h2>
                    <p className="text-gray-400 text-sm">Herramientas para puestos C-Level y Salarios $70k+</p>
                </div>
                <div className="text-left md:text-right bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-gray-500 text-xs mb-1">Inversión Total Única:</p>
                    <div className="text-4xl font-extrabold text-[#D4AF37] tracking-tight">
                        $4,000 <span className="text-sm font-normal text-gray-400 font-sans">MXN</span>
                    </div>
                    <div className="text-[10px] text-green-400 mt-1 flex items-center justify-end gap-1">
                        <Check className="w-3 h-3" /> IVA Incluido
                    </div>
                </div>
            </div>

            <div className="bg-[#050B14] rounded-xl border border-white/5 mb-10">
                {BENEFITS_DATA.map((b, i) => (
                    <BenefitAccordion key={i} title={b.title} highlight={b.highlight} description={b.desc} />
                ))}
            </div>
            
            <AlumniLogos />

            {/* Carrusel de Testimonios Ejecutivos */}
            <VipTestimonialSlider />

            {/* Historias Confidenciales */}
            <ConfidentialStories />

            <div className="flex flex-col gap-6">
                <button 
                    onClick={handleVipCheckout}
                    className="group relative w-full flex items-center justify-center gap-4 bg-[#D4AF37] hover:bg-[#c4a030] py-5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer text-[#00172D] focus:ring-2 focus:ring-[#F3E5AB] focus:outline-none"
                    aria-label="Aceptar actualización a VIP por 4500 pesos mexicanos"
                >
                    <div className="flex flex-col items-center">
                        <span className="font-extrabold text-lg uppercase tracking-wide flex items-center gap-2">
                            Aceptar Upgrade VIP <ArrowRight className="w-5 h-5" strokeWidth={3} />
                        </span>
                        <span className="text-[#00172D]/80 text-[10px] font-bold uppercase tracking-widest">
                            Un solo cargo seguro de $4,000 MXN
                        </span>
                    </div>
                </button>
                <SecurityBadge />
            </div>
          </div>
      </div>

      <div className="text-center mt-8">
          <button 
            onClick={handleDecline}
            className="text-gray-500 hover:text-gray-300 transition-colors text-xs underline decoration-gray-700 underline-offset-4 hover:decoration-gray-400 focus:outline-none focus:text-white"
          >
            No gracias, continuaré con el Plan Estándar de $2,000.
          </button>
      </div>
    </section>
  );
};

// ==========================================
// 5. PÁGINA PRINCIPAL
// ==========================================

export default function UpsellPage() {
  const { formattedTime } = useCountdown(900);

  return (
    <div className="min-h-screen bg-[#00172D] text-white font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Navbar de Confianza */}
      <header className="w-full border-b border-white/5 bg-[#00172D]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
           <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="font-bold tracking-tight text-gray-300 text-xs md:text-sm">
                AJ ENGLISH | <span className="text-white">CHECKOUT SEGURO</span>
              </span>
           </div>
           
           <div className="flex items-center gap-2 text-gray-400 text-xs" role="timer" aria-label="Tiempo restante de reserva">
              <span className="hidden md:inline">Reserva de sesión:</span>
              <div className="flex items-center gap-1 text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1 rounded border border-[#D4AF37]/20 font-mono font-bold">
                 <Clock className="w-3 h-3" aria-hidden="true" />
                 {formattedTime}
              </div>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-10 md:pt-16 pb-12">
        <section className="text-center max-w-3xl mx-auto mb-12">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/20 border border-blue-500/20 text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6">
              <Briefcase className="w-3 h-3" aria-hidden="true" />
              Paso 2 de 2: Selección de Nivel
           </div>
           
           <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
             Tu inscripción está <span className="text-green-400">confirmada.</span> <br/>
             <span className="text-gray-400 text-2xl md:text-3xl font-normal block mt-2">
                ¿Deseas activar el nivel <span className="text-[#D4AF37] italic"> VIP</span>?
             </span>
           </h1>
           
           <p className="text-gray-400 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
             Opción diseñada exclusivamente para profesionales que buscan posiciones de <strong>Alta Dirección</strong> y requieren privacidad, networking y estrategia salarial.
           </p>
        </section>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
           <OrderSummary />
           <VipOfferCard />
        </div>
      </main>

      {/* MEET AJ - Insertado aquí, antes del footer */}
      <MeetAJ />

      <LegalFooter />
    </div>
  );
}