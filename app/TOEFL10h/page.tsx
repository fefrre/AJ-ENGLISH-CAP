"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CheckCircle,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Star,
  Lock,
  Menu,
  X,
  AlertTriangle,
  MessageCircle,
  TrendingUp,
  Users,
  Clock,
  Award,
  XCircle,
  FileText,
  Mic,
  Briefcase,
  Target,
  Zap,
} from "lucide-react";

/**
 * BRAND SYSTEM & OPTIMIZACIONES
 * - Typography: Manrope (Headings/Btn) & Inter (Body).
 * - Colors: #00247d (Primary), #be133e (Red), #374151 (Body).
 * - Performance: Framer Motion dinámico, memoización, throttles.
 */

/* ---------------------- ESTILOS GLOBALES (FONT INJECTION) ---------------------- */
const GlobalStyles = () => (
  <style jsx global>{`
    @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap");

    .font-manrope {
      font-family: "Manrope", sans-serif;
    }
    .font-inter {
      font-family: "Inter", sans-serif;
    }
    html {
      scroll-behavior: smooth;
    }
  `}</style>
);

/* ---------------------- TIPOS ---------------------- */
interface Testimonial {
  id: number;
  initials: string;
  name: string;
  position: string;
  quote: string;
  score: string;
}
type FaqItemProps = { question: string; answer: string };

/* ---------------------- DATOS (Originales) ---------------------- */
const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    initials: "AM",
    name: "Andrés",
    position: "Estudiante · Australia",
    quote: "Alex, recibí los resultados. Quiero agradecerte por tu ayuda.",
    score: "TOEFL 85 → 106 en 3 semanas",
  },
  {
    id: 2,
    initials: "AK",
    name: "Ali",
    position: "Estudiante · Turquía",
    quote:
      "¡Es el mejor día de toda mi vida! Estoy muy feliz, Alex muchas gracias por el trabajo que hiciste por mí.",
    score: "TOEFL 37 → 90 en 6 meses",
  },
  {
    id: 3,
    initials: "AW",
    name: "Alex",
    position: "Estudiante · Canadá",
    quote:
      "Estoy satisfecho con el resultado de tu trabajo. Tu orientación fue muy útil.",
    score: "TOEFL 92 → 112 en 1.4 meses",
  },
  {
    id: 4,
    initials: "GP",
    name: "George",
    position: "Estudiante · Europa",
    quote:
      "Alex me enseñó cómo escribir usando lógica en ingles y dominar la sección de speaking.",
    score: "TOEFL 86 → 92 en 3 meses",
  },
  {
    id: 5,
    initials: "AL",
    name: "Alexa",
    position: "Estudiante · Austria",
    quote: "¡Muchas gracias!",
    score: "TOEFL 85 → 95 en 1 mes",
  },
  {
    id: 6,
    initials: "IA",
    name: "Irene",
    position: "Profesionista · USA",
    quote:
      "Trabajar con Alex me dio la confianza que necesitaba para pasar el TOEFL.",
    score: "TOEFL 85 → 92 en 2 meses",
  },
  {
    id: 7,
    initials: "CA",
    name: "Catarina",
    position: "IT Professional",
    quote: "¡Obtuve 8.5 en Speaking! Estoy muy feliz, Alex, ¡gracias!",
    score: "IELTS B1 → C1 en 2.5 meses",
  },
  {
    id: 8,
    initials: "TA",
    name: "Taty",
    position: "Profesionista · Roma",
    quote:
      "¡Gracias, está hecho! En medio de dificultades personales, ¡obtuve un puntaje muy bueno!",
    score: "IELTS B1 → C1 en 8 meses",
  },
  {
    id: 9,
    initials: "AN",
    name: "Anastasia",
    position: "Profesionista · Canadá",
    quote: "¡Lo logramos! Gracias, ¡puedo hacerlo mejor!",
    score: "Duolingo B1 → B2 en 3 meses",
  },
  {
    id: 10,
    initials: "AM",
    name: "Ana",
    position: "Estudiante · Turquía",
    quote:
      "El programa me dio la estructura para alcanzar mi meta y estudiar en el extranjero.",
    score: "TOEFL 81 → 89 en 1 mes",
  },
  {
    id: 11,
    initials: "KA",
    name: "Alexa",
    position: "Arquitecta",
    quote:
      "Gracias a este programa, mejoré mi CV, gané confianza y logré reubicarme al extranjero.",
    score: "Alcanzó nivel B2 en 1 mes",
  },
  {
    id: 12,
    initials: "NA",
    name: "Natalie",
    position: "Coordinadora · Viajes",
    quote:
      "Gracias por las clases muy interesantes y útiles. Informativas, educativas y divertidas.",
    score: "IELTS B2 → C1 en 5 meses",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "¿Cuánto tiempo toma ver resultados?",
    a: "Entre 6 y 8 semanas siguiendo el plan recomendado.",
  },
  {
    q: "¿Qué pasa si no puedo unirme en horarios en vivo?",
    a: "Tienes acceso completo a todas las grabaciones de las sesiones live.",
  },
  {
    q: "¿Es suficiente para aprobar mi TOEFL y graduarme?",
    a: "Sí. El programa está diseñado para llevarte desde tu nivel actual hasta el puntaje que necesitas.",
  },
  {
    q: "¿Puedo comenzar si tengo nivel bajo?",
    a: "Sí, siempre que estés dispuesto a estudiar 3 o 4 horas por semana. La mayoría necesita nivel B1 para este programa acelerado.",
  },
  {
    q: "¿Incluye material de estudio?",
    a: "Sí, material completo para Reading, Listening, Speaking y Writing.",
  },
  {
    q: "¿Puedo pagar hoy a precio especial y empezar después?",
    a: "Sí. Tu lugar y tu precio quedan asegurados.",
  },
  {
    q: "¿Es suficiente con 10 horas?",
    a: "Sí. Es un programa acelerado y altamente efectivo. Si necesitas un puntaje más alto de lo normal, y mi apoyo personal, tienes la opción VIP 20H.",
  },
];

const STARS = [1, 2, 3, 4, 5];

/* ---------------------- UTILS ---------------------- */
function useDynamicFramer() {
  const [fm, setFm] = useState<{ Motion?: any; AnimatePresence?: any } | null>(
    null
  );

  useEffect(() => {
    let mounted = true;
    import("framer-motion")
      .then((mod) => {
        if (!mounted) return;
        setFm({ Motion: mod.motion, AnimatePresence: mod.AnimatePresence });
      })
      .catch(() => {
        if (!mounted) return;
        setFm(null);
      });
    return () => {
      mounted = false;
    };
  }, []);
  return fm;
}

/* ---------------------- COMPONENTES ---------------------- */

const FaqItem: React.FC<FaqItemProps & { Motion?: any }> = React.memo(
  ({ question, answer, Motion }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="border-b border-gray-200 last:border-0">
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="w-full text-left py-6 px-2 flex justify-between items-center focus:outline-none hover:bg-gray-50 transition-colors rounded-lg group"
          aria-expanded={isOpen}
        >
          <span className="font-manrope font-semibold text-[#002147] text-lg md:text-xl pr-4 group-hover:text-[#00247d] transition-colors leading-[1.3]">
            {question}
          </span>
          <span
            className={`transform transition-transform duration-300 text-[#be133e] font-bold text-2xl flex-shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            {isOpen ? "−" : "+"}
          </span>
        </button>

        {Motion ? (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={
              isOpen
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.28 }}
            style={{ overflow: "hidden" }}
          >
            <p className="font-inter font-normal text-[17px] text-[#374151] px-2 pb-6 pt-2 leading-[1.6]">
              {answer}
            </p>
          </Motion.div>
        ) : (
          <div
            className={`overflow-hidden transition-all ${
              isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p className="font-inter font-normal text-[17px] text-[#374151] px-2 pb-6 pt-2 leading-[1.6]">
              {answer}
            </p>
          </div>
        )}
      </div>
    );
  }
);
FaqItem.displayName = "FaqItem";

const WhatsAppFloat: React.FC<{ Motion?: any }> = React.memo(({ Motion }) => {
  const phoneNumber = "19452417377";
  const message =
    "Hola AJ, estoy interesado en el Programa Acelerador. Quiero asegurar mi lugar con el precio especial.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  const btnClasses = "fixed bottom-6 right-6 z-[100] flex items-center group";

  if (Motion) {
    return (
      <Motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className={btnClasses}
      >
        <div className="mr-4 hidden md:group-hover:block bg-white text-[#002147] px-4 py-2 rounded-lg shadow-lg border border-gray-100 font-manrope font-bold text-sm whitespace-nowrap">
          ¿Tienes dudas? ¡Hablemos!
        </div>
        <div className="relative">
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
          <div className="relative w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl shadow-green-600/30 hover:bg-[#20bd5a] transition-colors cursor-pointer">
            <MessageCircle className="w-8 h-8 md:w-9 md:h-9 text-white fill-white" />
          </div>
        </div>
      </Motion.a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={btnClasses}
    >
      <div className="mr-4 hidden md:group-hover:block bg-white text-[#002147] px-4 py-2 rounded-lg shadow-lg border border-gray-100 font-manrope font-bold text-sm whitespace-nowrap">
        ¿Tienes dudas? ¡Hablemos!
      </div>
      <div className="relative">
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
        <div className="relative w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl shadow-green-600/30 hover:bg-[#20bd5a] transition-colors cursor-pointer">
          <MessageCircle className="w-8 h-8 md:w-9 md:h-9 text-white fill-white" />
        </div>
      </div>
    </a>
  );
});
WhatsAppFloat.displayName = "WhatsAppFloat";

/* TestimonialCard */
const TestimonialCard: React.FC<{ testimonial: Testimonial; Motion?: any }> =
  React.memo(({ testimonial, Motion }) => {
    const content = (
      <>
        <div className="flex justify-center mb-4">
          <div
            className="w-[60px] h-[60px] rounded-full flex items-center justify-center text-white font-manrope font-bold text-[20px]"
            style={{
              background: "linear-gradient(135deg, #BE133E 0%, #CF142B 100%)",
            }}
          >
            {testimonial.initials}
          </div>
        </div>

        <div className="flex justify-center gap-1 mb-5">
          {STARS.map((s) => (
            <Star
              key={s}
              className="w-[18px] h-[18px]"
              style={{ fill: "#D4AF37", color: "#D4AF37" }}
            />
          ))}
        </div>

        <div className="flex-1 mb-6">
          <p className="font-inter text-[17px] leading-[1.6] text-[#374151] text-center italic">
            "{testimonial.quote}"
          </p>
        </div>

        <div className="text-center border-t border-gray-100 pt-5">
          <h4 className="font-manrope font-semibold text-[20px] text-[#002147] mb-1">
            {testimonial.name}
          </h4>
          <p className="font-inter text-[15px] text-[#374151] mb-2 opacity-80">
            {testimonial.position}
          </p>
          <p className="font-manrope text-[16px] font-bold text-[#BE133E]">
            {testimonial.score}
          </p>
        </div>
      </>
    );

    const cardClasses =
      "bg-white rounded-[25px] p-8 md:p-10 border border-[#e5e7eb] shadow-[0_4px_28px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 max-w-[340px] mx-auto h-full flex flex-col";

    if (Motion) {
      return (
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className={cardClasses}
        >
          {content}
        </Motion.div>
      );
    }

    return <div className={cardClasses}>{content}</div>;
  });
TestimonialCard.displayName = "TestimonialCard";

/* ---------------------- MAIN COMPONENT ---------------------- */

export default function LandingPageOptimized() {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [mounted, setMounted] = useState(false);

  const lastScrollYRef = useRef(0);
  const isNavbarVisibleRef = useRef(true);
  const tickingRef = useRef(false);
  const autoPlayRef = useRef<number | null>(null);
  const hoverRef = useRef(false);

  const fm = useDynamicFramer();
  const Motion = fm?.Motion;
  const AnimatePresence = fm?.AnimatePresence;

  /* Resize Handler */
  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) setCardsPerView(1);
      else if (w < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    handleResize();

    let rafId = 0;
    const onResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          handleResize();
          rafId = 0;
        });
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  /* Scroll Handler */
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(() => {
        const current = window.scrollY;
        const last = lastScrollYRef.current;
        if (current > last && current > 100) {
          if (isNavbarVisibleRef.current) {
            isNavbarVisibleRef.current = false;
            setIsNavbarVisible(false);
          }
        } else {
          if (!isNavbarVisibleRef.current) {
            isNavbarVisibleRef.current = true;
            setIsNavbarVisible(true);
          }
        }
        lastScrollYRef.current = current;
        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Autoplay Carousel */
  useEffect(() => {
    const start = () => {
      stopInterval();
      autoPlayRef.current = window.setInterval(() => {
        if (!hoverRef.current) {
          setCurrentIndex((p) => (p + 1) % TESTIMONIALS.length);
        }
      }, 5000);
    };
    const stopInterval = () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    };

    start();
    return () => stopInterval();
  }, [cardsPerView]);

  /* Carousel Logic */
  const nextSlide = useCallback(() => {
    setCurrentIndex((p) => (p + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  const goToIndex = useCallback((idx: number) => {
    setCurrentIndex(idx % TESTIMONIALS.length);
  }, []);

  const visibleTestimonials = useMemo(() => {
    const visible: Testimonial[] = [];
    for (let i = 0; i < cardsPerView; i++) {
      visible.push(TESTIMONIALS[(currentIndex + i) % TESTIMONIALS.length]);
    }
    return visible;
  }, [cardsPerView, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
  };
  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    else if (distance < -50) prevSlide();
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white font-inter selection:bg-[#be133e] selection:text-white relative overflow-x-hidden">
      <GlobalStyles />
      
      {/* FIX 1: Ocultamos el botón de WhatsApp si el menú móvil está abierto 
         para evitar que se encime (z-index clash).
      */}
      {!isMobileMenuOpen && <WhatsAppFloat Motion={Motion} />}

      {/* NAVBAR OPTIMIZADA */}
      <nav
        className={`fixed top-0 w-full z-[60] transition-transform duration-300 border-b border-[#e5e7eb] ${
          isNavbarVisible ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          // FIX 2: Fondo sólido explícito cuando el menú está abierto
          backgroundColor: isMobileMenuOpen ? "#ffffff" : "rgba(255,255,255,0.95)",
          backdropFilter: isMobileMenuOpen ? "none" : "blur(16px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex justify-between items-center relative z-[70]">
          <a href="#" className="flex items-center gap-3 group relative z-50">
            <div className="flex-shrink-0">
              <img
                src="/logo-aj.png"
                alt="AJ English CAP"
                className="h-10 md:h-12 w-auto object-contain"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <span className="hidden md:flex items-baseline gap-1 font-manrope">
              <span className="font-extrabold text-xl md:text-2xl tracking-tight text-[#00247d]">
                AJ ENGLISH
              </span>
              <span className="font-extrabold text-xl md:text-2xl tracking-tight text-[#be133e]">
                CAP
              </span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {["Resultados", "Mentoría", "FAQ"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace("ó", "o")}`}
                className="font-manrope font-bold text-sm text-[#374151] hover:text-[#00247d] transition-colors"
              >
                {link}
              </a>
            ))}
            <a
              href="/TOEFL20h"
              className="px-8 py-3 rounded-[50px] font-manrope font-bold text-[14px] text-white transition-all shadow-md hover:shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #00172d 0%, #00247d 100%)",
              }}
            >
              <Lock className="w-3 h-3" /> Agenda tu Evaluación
            </a>
          </div>

          {/* FIX 3: z-index alto para el botón hamburguesa */}
          <button
            className="md:hidden z-[70] p-2 text-[#002147] focus:outline-none bg-transparent"
            onClick={() => setIsMobileMenuOpen((s) => !s)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* mobile menu (FIX 4: Fondo sólido y h-screen) */}
        {AnimatePresence ? (
          <AnimatePresence>
            {isMobileMenuOpen && (
              <Motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="md:hidden fixed inset-0 bg-[#ffffff] z-[50] pt-28 px-6 flex flex-col gap-6 h-screen overflow-y-auto"
              >
                 {["Resultados", "Mentoría", "FAQ"].map((link) => (
                  <a
                    key={link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    href={`#${link.toLowerCase().replace("ó", "o")}`}
                    className="font-manrope text-2xl font-bold text-[#002147] border-b border-gray-100 pb-4"
                  >
                    {link}
                  </a>
                ))}
                
                <a
                  onClick={() => setIsMobileMenuOpen(false)}
                  href="/TOEFL20h"
                  className="w-full py-5 text-center rounded-xl font-manrope font-bold text-white bg-[#00172d] flex justify-center items-center gap-2 shadow-lg mt-4"
                >
                  <Lock className="w-5 h-5" /> Agenda tu Evaluación
                </a>
              </Motion.div>
            )}
          </AnimatePresence>
        ) : (
          /* Fallback sin Motion */
          isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 bg-[#ffffff] z-[50] pt-28 px-6 flex flex-col gap-6 h-screen overflow-y-auto">
               {["Resultados", "Mentoría", "FAQ"].map((link) => (
                  <a
                    key={link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    href={`#${link.toLowerCase().replace("ó", "o")}`}
                    className="font-manrope text-2xl font-bold text-[#002147] border-b border-gray-100 pb-4"
                  >
                    {link}
                  </a>
                ))}
                <a
                  onClick={() => setIsMobileMenuOpen(false)}
                  href="/TOEFL20h"
                  className="w-full py-5 text-center rounded-xl font-manrope font-bold text-white bg-[#00172d] flex justify-center items-center gap-2 shadow-lg mt-4"
                >
                  <Lock className="w-5 h-5" /> Agenda tu Evaluación
                </a>
            </div>
          )
        )}
      </nav>

      {/* HERO SECTION */}
      <header className="relative pt-32 md:pt-48 pb-20 md:pb-28 px-4 sm:px-6 lg:px-8 z-10 bg-gradient-to-br from-white to-[#f7f9fc]">
        <div className="max-w-7xl mx-auto">
          {Motion ? (
            <Motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
            >
              {/* Left Content */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <div className="inline-block mb-6 md:mb-8">
                 {/*} <span className="px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-[#be133e] text-[11px] font-manrope font-bold uppercase tracking-widest flex items-center gap-2 mx-auto lg:mx-0 shadow-sm w-fit animate-pulse">
                    <AlertTriangle className="w-3 h-3" />
                    Cierre de Inscripciones: 30 de Diciembre
                  </span>*/}
                </div>

                <h1 className="font-manrope font-extrabold text-[40px] sm:text-5xl md:text-6xl text-[#00247d] leading-[1.1] mb-6">
                  Obtén el puntaje que necesitas en{" "}
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#be133e] to-[#cf142b]">
                    6–8 semanas.
                  </span>
                </h1>

                <p className="font-inter font-normal text-[17px] md:text-[19px] text-[#374151] mb-6 leading-[1.6] max-w-xl mx-auto lg:mx-0">
                  Desbloquea trabajos mejor pagados con inglés certificado.{" "}
                  <br />
                  <span className="font-semibold text-[#002147]">
                    Programa Acelerador de 10 Horas.
                  </span>
                </p>

                <div className="flex flex-col md:flex-row items-center gap-4 mb-8 justify-center lg:justify-start">
                  <div className="flex items-baseline gap-2">
                    <span className="text-gray-400 line-through font-manrope font-bold text-lg">
                      $4,000
                    </span>
                    <span className="text-[#be133e] font-manrope font-extrabold text-3xl">
                      $2,000 MXN
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase bg-gray-100 px-2 py-1 rounded">
                    Solo 10 lugares/mes
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <a
                    href="/TOEFL20h"
                    className="w-full sm:w-auto px-8 py-5 rounded-[50px] text-white font-manrope font-bold text-[18px] shadow-xl shadow-red-600/20 hover:shadow-red-600/30 transition-all transform hover:-translate-y-1 flex justify-center items-center gap-2 active:scale-95"
                    style={{
                      background:
                        "linear-gradient(135deg, #be133e 0%, #cf142b 100%)",
                    }}
                  >
                    Agenda tu evaluación gratuita{" "}
                    <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0 flex justify-center lg:justify-end">
                <div className="absolute inset-0 bg-blue-600 rounded-full blur-[60px] opacity-10 animate-pulse" />
                <div className="relative z-20 w-full max-w-[400px] lg:max-w-[500px]">
                  <img
                    src="/AJE.jpg"
                    alt="AJ English CAP Logo"
                    className="w-full h-auto object-contain rounded-2xl shadow-[0_20px_60px_-15px_rgba(37,99,235,0.3)] ring-1 ring-white/20 hover:scale-105 transition-all duration-500 hover:shadow-[0_30px_70px_-15px_rgba(37,99,235,0.4)]"
                  />
                </div>
              </div>
            </Motion.div>
          ) : (
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <h1 className="font-manrope font-extrabold text-[40px] sm:text-5xl md:text-6xl text-[#00247d] leading-[1.1] mb-6">
                  Obtén el puntaje que necesitas.
                </h1>
                <a
                  href="/TOEFL20h"
                  className="inline-flex px-8 py-5 rounded-[50px] text-white font-manrope font-bold bg-[#be133e]"
                >
                  Agenda tu evaluación gratuita
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* TRUST ICONS */}
      <section className="bg-white py-10 border-y border-[#e5e7eb] relative z-20">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-90">
          <div className="flex items-center gap-3 group cursor-default min-w-[140px] justify-center">
            <ShieldCheck className="w-6 h-6 text-green-600" />
            <span className="font-manrope font-bold text-[#374151] text-sm">
              SSL 256-bit
            </span>
          </div>
          <div className="flex items-center gap-3 group cursor-default min-w-[140px] justify-center">
            <CheckCircle className="w-6 h-6 text-blue-600" />
            <span className="font-manrope font-bold text-[#374151] text-sm">
              +500 Graduados
            </span>
          </div>
          <div className="flex items-center gap-3 group cursor-default min-w-[140px] justify-center">
            <span className="text-yellow-500 text-lg">★★★★★</span>
            <span className="font-manrope font-bold text-[#374151] text-sm">
              4.9/5 Satisfacción
            </span>
          </div>
        </div>
      </section>

      {/* PAIN POINTS (Light & Professional) */}
      <section className="bg-gray-50 py-20 px-4 relative">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="font-manrope font-extrabold text-3xl text-[#00247d] mb-10">
            ¿Te identificas con esto?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Aún no te gradúas por el examen",
              "Te congelas al hablar inglés",
              "Quieres ganar más pero el idioma te detiene",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-[20px] border border-red-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-6 h-6 text-[#be133e]" />
                </div>
                <p className="font-inter text-[#374151] font-medium text-lg leading-snug">
                  "{item}"
                </p>
              </div>
            ))}
          </div>
          <p className="mt-12 font-manrope font-bold text-[#002147] text-xl">
            Este programa es tu solución directa, simple y garantizada.
          </p>
        </div>
      </section>

      {/* BENEFITS (Transformation) */}
      <section className="py-20 px-4 max-w-7xl mx-auto bg-white">
        <div className="text-center mb-16">
          <span className="text-[#be133e] font-manrope font-bold text-xs uppercase tracking-widest">
            Transformación Real
          </span>
          <h2 className="font-manrope font-extrabold text-4xl text-[#00247d] mt-2">
            Lo que vas a lograr
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {[
            {
              t: "Aprobar y graduarte a tiempo",
              d: "Te preparamos para registrar tu examen antes de febrero y llegar con confianza total.",
            },
            {
              t: "Fluidez real en 6–8 semanas",
              d: "No inglés de salón. Inglés de trabajo. Inglés profesional que abre puertas.",
            },
            {
              t: "Usar inglés sin miedo",
              d: "Te enseño a pensar, reaccionar y comunicarte bajo presión con nativos.",
            },
            {
              t: "Acceder a sueldos de $15k–$25k",
              d: "Con inglés certificado puedes aspirar a mejores ingresos aunque aún no te gradúes.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-5 items-start">
              <div className="mt-1 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                  {item.t}
                </h3>
                <p className="font-inter text-gray-600 leading-relaxed">
                  {item.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAM BREAKDOWN */}
      <section className="bg-[#f7f9fc] py-20 px-4 border-y border-[#e5e7eb]">
        <div className="max-w-6xl mx-auto">
          {/* Diagnostic Card */}
          <div className="bg-white rounded-[25px] p-8 md:p-12 shadow-[0_4px_28px_rgba(0,0,0,0.05)] border border-[#e5e7eb] mb-12 flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-blue-50 text-[#00247d] text-xs font-bold uppercase rounded-full mb-4">
                Paso 1
              </div>
              <h3 className="font-manrope font-bold text-3xl text-[#00247d] mb-4">
                Diagnóstico Integral Inicial
              </h3>
              <p className="font-inter text-gray-600 mb-6">
                Antes de entrenar, medimos tu nivel real con una evaluación
                profesional.
              </p>
              <div className="grid grid-cols-2 gap-4 font-inter text-sm font-medium text-gray-700">
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                  <Clock className="w-4 h-4 text-[#be133e]" /> Reading (1H)
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                  <Clock className="w-4 h-4 text-[#be133e]" /> Listening (1H)
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                  <FileText className="w-4 h-4 text-[#be133e]" /> Writing (1H)
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                  <Mic className="w-4 h-4 text-[#be133e]" /> Speaking (30 min)
                </div>
              </div>
            </div>
            <div className="hidden md:flex w-1/3 justify-center">
              <Target className="w-32 h-32 text-blue-100" />
            </div>
          </div>

          {/* 10 Hours Content */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="font-manrope font-extrabold text-3xl text-[#00247d] mb-6">
                Las 10 Horas 1:1
              </h3>
              <p className="font-inter text-gray-600 mb-8 italic">
                Sesiones personalizadas enfocadas en resultados rápidos.
              </p>

              <div className="space-y-8">
                <div className="relative pl-6 border-l-2 border-[#be133e]">
                  <h4 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                    Speaking de Examen
                  </h4>
                  <p className="font-inter text-sm text-gray-600">
                    Estrategias, fluidez bajo presión y respuestas de alto
                    puntaje.
                  </p>
                </div>
                <div className="relative pl-6 border-l-2 border-[#be133e]">
                  <h4 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                    Inglés Profesional Real
                  </h4>
                  <p className="font-inter text-sm text-gray-600">
                    Cómo sonar experto, negociar salario y hablar en juntas.
                  </p>
                </div>
                <div className="relative pl-6 border-l-2 border-[#be133e]">
                  <h4 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                    Soporte Mixto
                  </h4>
                  <p className="font-inter text-sm text-gray-600">
                    Refuerzo en Reading, Listening o Writing según tu
                    diagnóstico.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#002147] text-white p-8 md:p-10 rounded-[25px] flex flex-col justify-center shadow-lg">
              <Users className="w-12 h-12 text-[#be133e] mb-6" />
              <h3 className="font-manrope font-bold text-2xl mb-4">
                Acceso Diario a Sesiones Grupales
              </h3>
              <p className="font-inter text-gray-300 leading-relaxed mb-8">
                Si no puedes entrar en vivo, tendrás acceso a las grabaciones.
                Aprenderás estrategias y técnicas que aplican directo para tu
                examen.
              </p>
              <div className="bg-white/10 p-5 rounded-xl border border-white/10 flex gap-3 items-center">
                <Zap className="w-5 h-5 text-yellow-400" />
                <p className="text-sm font-bold font-manrope">
                  Incluido sin costo adicional
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BONUSES (Formal Style) */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            {/*<span className="bg-[#be133e] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
              Oferta hasta 30de Diciembre
            </span>*/}
            <h2 className="font-manrope font-extrabold text-3xl text-[#00247d] mt-6">
              Inclusiones Estratégicas
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Bonus 1 */}
            <div className="bg-white p-8 rounded-[20px] border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:border-red-100 transition-colors group">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#00247d] transition-colors">
                <Users className="w-6 h-6 text-[#00247d] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                Comunidad y Sesiones Live
              </h3>
              <p className="font-inter text-sm text-gray-500 mb-4 line-through">
                Valor regular: $2,000 MXN
              </p>
              <p className="font-inter text-gray-700 leading-relaxed">
                Acceso ilimitado a entrenamientos diarios para mantener tu
                práctica constante.
              </p>
            </div>
            {/* Bonus 2 */}
            <div className="bg-white p-8 rounded-[20px] border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:border-red-100 transition-colors group">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#00247d] transition-colors">
                <Briefcase className="w-6 h-6 text-[#00247d] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-manrope font-bold text-xl text-[#002147] mb-2">
                Estrategia de Empleo y Negociación
              </h3>
              <p className="font-inter text-sm text-gray-500 mb-4 line-through">
                Valor regular: $2,000 MXN
              </p>
              <p className="font-inter text-gray-700 leading-relaxed">
                Optimización de Perfil Profesional y técnicas para aspirar a
                salarios de $15k–$25k.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GUARANTEES */}
      <section className="bg-gray-50 py-16 px-4 border-t border-[#e5e7eb]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <ShieldCheck className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="font-manrope font-bold text-lg text-[#002147] mb-2">
                Garantía de Preparación
              </h3>
              <p className="font-inter text-sm text-gray-600">
                Si sigues el plan, te llevamos de cero confianza a estar listo
                para presentar tu examen en 6–8 semanas.
              </p>
            </div>
            <div className="flex-1 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <Award className="w-10 h-10 text-[#be133e] mb-4" />
              <h3 className="font-manrope font-bold text-lg text-[#002147] mb-2">
                Garantía de Graduación
              </h3>
              <p className="font-inter text-sm text-gray-600">
                Compromiso total de prepararte hasta aprobar (para graduados a
                partir de mayo 2026).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE & MENTOR */}
      <section id="mentoría" className="py-20 px-4 max-w-7xl mx-auto bg-white">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="font-manrope font-bold text-2xl text-[#00247d] mb-8">
              Perfil del Candidato Ideal
            </h3>
            <div className="space-y-4 mb-10">
              {[
                "Necesitas puntaje en 6–8 semanas",
                "Buscas inglés profesional y no académico",
                "Quieres aumentar tus ingresos a corto plazo",
                "Comprometido a estudiar 3-4 horas por semana",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3 items-center text-sm font-inter text-gray-700 font-medium"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />{" "}
                  {item}
                </div>
              ))}
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h4 className="font-manrope font-bold text-[#be133e] mb-4 text-sm uppercase tracking-wide">
                Este programa no es para ti si:
              </h4>
              <ul className="space-y-3 text-sm font-inter text-gray-600">
                <li className="flex gap-3">
                  <XCircle className="w-5 h-5 text-gray-400 shrink-0" /> Buscas
                  la opción más económica sin importar resultados
                </li>
                <li className="flex gap-3">
                  <XCircle className="w-5 h-5 text-gray-400 shrink-0" /> No
                  tienes tiempo para invertir en tu futuro
                </li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-50 rounded-full z-0"></div>
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 bg-gray-200 rounded-[20px] overflow-hidden shrink-0 shadow-md border-2 border-white">
                <img
                  src="/AJimage.svg"
                  alt="AJ"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-manrope font-extrabold text-2xl text-[#002147] mb-1">
                  AJ
                </h3>
                <p className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-4">
                  Examinador Certificado & Business Coach
                </p>
                <p className="font-inter text-gray-600 leading-relaxed mb-4 text-sm">
                  Con más de 17 años de experiencia global, he preparado a
                  profesionales para exámenes de alta exigencia y negociaciones
                  en USA, Europa y Dubai.
                </p>
                <p className="font-manrope font-bold text-[#00247d] text-lg">
                  "Tu éxito es una estrategia, no un deseo."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL (Original & Optimized) */}
      <section
        id="resultados"
        className="bg-[#f7f9fc] py-20 md:py-24 relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-manrope text-[#be133e] font-bold text-xs uppercase tracking-widest mb-3 block">
              Trayectoria
            </span>
            <h2 className="font-manrope font-extrabold text-[40px] md:text-5xl text-[#00247d] mb-4">
              Resultados Verificados
            </h2>
            <p className="font-inter text-[17px] text-[#374151] max-w-2xl mx-auto leading-[1.6]">
              Más de 500 profesionistas han transformado sus carreras con AJ
              English CAP.
            </p>
          </div>

          <div className="relative">
            <div
              className="overflow-hidden py-8"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex gap-6 justify-center items-stretch"
                onMouseEnter={() => (hoverRef.current = true)}
                onMouseLeave={() => (hoverRef.current = false)}
              >
                {AnimatePresence ? (
                  <AnimatePresence mode="wait">
                    {visibleTestimonials.map((t) => (
                      <div
                        key={t.id}
                        className="flex-shrink-0"
                        style={{
                          width:
                            cardsPerView === 1
                              ? "90%"
                              : cardsPerView === 2
                              ? "45%"
                              : "30%",
                        }}
                      >
                        <TestimonialCard testimonial={t} Motion={Motion} />
                      </div>
                    ))}
                  </AnimatePresence>
                ) : (
                  visibleTestimonials.map((t) => (
                    <div
                      key={t.id}
                      className="flex-shrink-0"
                      style={{
                        width:
                          cardsPerView === 1
                            ? "90%"
                            : cardsPerView === 2
                            ? "45%"
                            : "30%",
                      }}
                    >
                      <TestimonialCard testimonial={t} />
                    </div>
                  ))
                )}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white p-4 rounded-full shadow-lg border border-[#e5e7eb] hover:bg-gray-50 transition-all z-20 text-[#002147] active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white p-4 rounded-full shadow-lg border border-[#e5e7eb] hover:bg-gray-50 transition-all z-20 text-[#002147] active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? "w-8 bg-[#be133e]"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`dot-${idx}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-4 relative z-10 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-manrope font-extrabold text-4xl text-[#00247d] mb-4">
            Inversión & Inscripción
          </h2>
          <p className="font-inter text-gray-500 mb-8">
            Sin inscripción. Sin costos ocultos.
          </p>

          <div className="bg-white rounded-[25px] shadow-[0_8px_40px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden max-w-lg mx-auto transform hover:-translate-y-1 transition-transform">
           {/* <div className="bg-[#be133e] text-white py-3 text-xs font-bold uppercase tracking-widest">
              Válido hasta 30 de Diciembre
            </div>*/}
            <div className="p-10">
              <div className="flex justify-center items-baseline gap-3 mb-2">
                <span className="text-gray-400 line-through text-lg font-manrope font-bold">
                  $4,000
                </span>
                <span className="font-manrope text-6xl font-extrabold text-[#002147] tracking-tighter">
                  $2,000
                </span>
                <span className="text-sm font-bold text-gray-400">MXN</span>
              </div>
            {  /*<p className="text-xs text-red-500 font-bold mb-8 uppercase tracking-wide">
                //Precio aumenta el 30 de Diciembre
              </p>*/}

              <a
                href="/TOEFL20h"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-[50px] bg-gradient-to-r from-[#be133e] to-[#cf142b] text-white font-bold font-manrope text-lg shadow-xl shadow-red-600/20 hover:shadow-red-600/40 transition-all mb-8"
              >
                Asegurar mi lugar <ChevronRight className="w-5 h-5" />
              </a>

              <div className="text-left bg-gray-50 p-6 rounded-xl border border-gray-100">
                <p className="font-bold text-[#002147] mb-4 text-sm uppercase">
                  El Sistema Completo incluye:
                </p>
                <ul className="space-y-3 text-sm font-inter text-gray-600">
                  <li className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />{" "}
                    Preparación Writing, Reading, Listening
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />{" "}
                    Simulaciones oficiales diarias
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />{" "}
                    Material estratégico de estudio
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />{" "}
                    Técnicas de Inglés Profesional
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 bg-[#f7f9fc]">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-manrope font-extrabold text-3xl text-center text-[#00247d] mb-12">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-4">
            {FAQS.map((f, i) => (
              <FaqItem key={i} question={f.q} answer={f.a} Motion={Motion} />
            ))}
          </div>
          <div className="text-center mt-16">
            <p className="font-manrope font-bold text-xl text-[#002147] mb-4">
              Si tu inglés se detiene, tu futuro también.
            </p>
            <p className="font-inter text-gray-600 mb-8">
              Hoy puedes cambiarlo. En semanas, no en años.
            </p>
            <a
              href="/TOEFL20h"
              className="inline-block px-10 py-4 rounded-full bg-[#002147] text-white font-bold font-manrope shadow-lg hover:bg-[#00247d] transition-colors"
            >
              Agenda tu evaluación gratuita
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#002147] text-white pt-16 pb-8 border-t-4 border-[#be133e] relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
          <h3 className="font-manrope font-extrabold text-2xl tracking-tight mb-2">
            AJ ENGLISH <span className="text-[#be133e]">CAP</span>
          </h3>
          <p className="text-sm text-gray-400 mb-8">
            Transformando carreras con inglés estratégico.
          </p>
          <div className="border-t border-white/10 pt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-4">
            <span className="text-xs text-gray-500 font-inter">
              © 2025 AJ Career Accelerator Program. Todos los derechos
              reservados.
            </span>
            <div className="flex gap-2 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
              {["VISA", "Mastercard", "Stripe"].map((p) => (
                <span
                  key={p}
                  className="border border-white/30 px-2 py-1 rounded text-[10px] font-bold font-manrope"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}