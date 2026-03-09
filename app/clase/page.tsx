'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Calendar, 
  Clock, 
  Video, 
  User, 
  ArrowRight, 
  AlertTriangle,
  Globe,
  Briefcase,
  Target
} from 'lucide-react';

// --- CONFIGURACIÓN ---
const WHATSAPP_NUMBER = "19452417377"; // Tu número
const WHATSAPP_MESSAGE = "Hola AJ, quiero reservar mi lugar para la clase gratuita de este sábado.";
const REGISTRATION_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// --- VARIANTES DE ANIMACIÓN ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6 } 
  }
};

export default function RegistrationPage() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#be133e] selection:text-white">
      
      {/* --- NAVBAR SIMPLIFICADO (Solo Logo) --- */}
      <nav className="w-full py-6 px-6 md:px-12 flex justify-center border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="font-extrabold text-2xl tracking-tight" style={{ fontFamily: 'Manrope, sans-serif', color: '#00247d' }}>
          AJ ENGLISH <span style={{ color: '#be133e' }}>CAP</span>
        </div>
      </nav>

      {/* --- SECTION 1: HERO (Above the Fold) --- */}
      <header className="relative pt-16 pb-20 px-6 overflow-hidden">
        {/* Fondo decorativo sutil */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10 translate-x-1/3 -translate-y-1/4"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-[#be133e] text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#be133e]"></span>
            </span>
            Entrenamiento en Vivo · Este Sábado
          </motion.div>

          <motion.h1 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp}
            className="font-extrabold text-4xl md:text-6xl text-[#002147] mb-6 leading-tight"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Accede a mejores oportunidades profesionales <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#be133e] to-[#cf142b]">usando inglés</span>
          </motion.h1>

          <motion.p 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Un entrenamiento estratégico para profesionales que quieren crecer, acceder a roles internacionales y aumentar su ingreso — <span className="font-bold text-gray-900">sin perder años en clases tradicionales.</span>
          </motion.p>

          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeInUp}
            className="flex flex-col items-center gap-3"
          >
            <a 
              href={REGISTRATION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-8 py-4 rounded-full bg-[#00247d] text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              👉 Reservar mi lugar para este sábado
            </a>
            <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-[#be133e]" />
              Cupos limitados para mantener la sesión interactiva.
            </p>
          </motion.div>
        </div>
      </header>

      {/* --- SECTION 2: ¿PARA QUIÉN ES? --- */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#002147] text-center mb-10">
            Este entrenamiento es para ti si:
          </h2>
          <div className="grid gap-4">
            {[
              "Ya trabajas (o quieres trabajar) en entornos profesionales o internacionales.",
              "Sabes que el inglés importa, pero no quieres clases académicas aburridas.",
              "Buscas acceso profesional y estrategia, no solo reglas gramaticales.",
              "Te importan el crecimiento, la movilidad y el ingreso."
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-gray-700 font-medium text-base md:text-lg">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-8 italic font-medium">
            "Esto no es una clase de inglés tradicional. Es una sesión estratégica de carrera."
          </p>
        </div>
      </section>

      {/* --- SECTION 3: ¿QUÉ VAS A APRENDER? --- */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#be133e] font-bold text-xs uppercase tracking-widest">Contenido de la Sesión</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#002147] mt-2">
              Lo que descubrirás este sábado
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#00247d] transition-colors">
                <Briefcase className="w-6 h-6 text-[#00247d] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Impacto Real en Carrera</h3>
              <p className="text-gray-600">Cómo el inglés realmente impacta promociones, roles internacionales y techos salariales.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#be133e] transition-colors">
                <Target className="w-6 h-6 text-[#be133e] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Estrategia vs. Estudio</h3>
              <p className="text-gray-600">La diferencia crítica entre "estudiar inglés" por años y usar el inglés estratégicamente hoy.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#00247d] transition-colors">
                <Globe className="w-6 h-6 text-[#00247d] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">El Enfoque CAP</h3>
              <p className="text-gray-600">Cómo profesionales logran resultados más rápido y con menos desgaste mental.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#be133e] transition-colors">
                <CheckCircle className="w-6 h-6 text-[#be133e] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[#002147] mb-3">Tu Nivel Real</h3>
              <p className="text-gray-600">Qué nivel de inglés necesitas realmente según tus objetivos profesionales específicos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 4 & 5: CONTEXTO CAP + EXAMENES --- */}
      <section className="py-16 bg-[#00172d] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">¿Qué es el Career Accelerator Program (CAP)?</h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            CAP es un sistema diseñado para ayudar a profesionales a usar el inglés como un <strong className="text-white">multiplicador de carrera</strong>: mejores posiciones, más opciones, mayor ingreso y acceso internacional.
            <br/><br/>
            <span className="text-[#be133e] font-bold text-xl block mt-4">No es solo aprender inglés. Es Career Access.</span>
          </p>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 text-left">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#be133e]" />
              ¿Y los exámenes como TOEFL o IELTS?
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Algunos profesionales necesitan certificaciones para objetivos específicos (migración, maestrías). En CAP, la preparación para exámenes se incluye <strong>solo cuando sirve a tu objetivo profesional</strong>.
              <br/><br/>
              Los resultados vienen primero. Los exámenes son solo herramientas.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION 6: LOGÍSTICA --- */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-[#00247d] py-4 px-6 text-center">
              <h3 className="text-white font-bold text-xl uppercase tracking-wider">Detalles de la Sesión</h3>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-[#00247d]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Cuándo</p>
                  <p className="text-gray-900 font-bold text-lg">Este Sábado (En Vivo)</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#00247d]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Duración</p>
                  <p className="text-gray-900 font-bold text-lg">60 – 75 Minutos</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5 text-[#00247d]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Formato</p>
                  <p className="text-gray-900 font-bold text-lg">Online (Zoom)</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-[#00247d]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Facilitador</p>
                  <p className="text-gray-900 font-bold text-lg">AJ (Estratega de Carrera)</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100">
              <p className="text-sm text-gray-500 italic">No es una grabación. Es una sesión interactiva.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 7: CTA FINAL --- */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#002147] mb-8">
            ¿Listo para mejorar tu acceso profesional?
          </h2>
          
          <a 
            href={REGISTRATION_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 w-full md:w-auto px-10 py-5 rounded-full bg-[#be133e] text-white font-bold text-xl shadow-xl hover:shadow-red-900/20 hover:scale-105 transition-all"
          >
            Reservar mi lugar ahora <ArrowRight className="w-6 h-6" />
          </a>
          
          <div className="mt-8 space-y-2">
            <p className="text-sm text-gray-500 font-medium">Sin presión. Sin compromiso.</p>
            <p className="text-sm text-gray-400">Solo claridad sobre tu siguiente paso profesional.</p>
          </div>
        </div>
      </section>

      {/* --- FOOTER MINIMALISTA --- */}
      <footer className="bg-white border-t border-gray-100 py-10 text-center">
        <p className="text-xs text-gray-400">© 2025 AJ Career Accelerator Program.</p>
      </footer>

    </div>
  );
}